from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List
import uuid
from datetime import datetime, timezone
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.utils import formatdate
import asyncio
from contextlib import asynccontextmanager


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Lifespan context manager for startup and shutdown
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Nothing to do here
    yield
    # Shutdown: Close MongoDB connection
    client.close()

# Create the main app with lifespan
app = FastAPI(lifespan=lifespan)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

# Email Configuration
def send_email(sender_name: str, sender_email: str, subject: str, message_body: str):
    """Send email to the configured recipient email"""
    try:
        smtp_server = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('SMTP_PORT', '587'))
        sender_email_config = os.environ.get('SENDER_EMAIL')
        sender_password = os.environ.get('SENDER_PASSWORD')
        recipient_email = os.environ.get('RECIPIENT_EMAIL')
        
        if not all([sender_email_config, sender_password, recipient_email]):
            logger.error("Email configuration incomplete. Check .env file.")
            return False
        
        # Create message
        msg = MIMEMultipart('alternative')
        msg['From'] = f"{sender_name} <{sender_email_config}>"
        msg['To'] = recipient_email
        msg['Subject'] = f"New Contact Form Submission: {subject}"
        msg['Date'] = formatdate(localtime=True)
        msg['Reply-To'] = sender_email
        
        # HTML version of the email
        html = f"""\
        <html>
          <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; border-radius: 8px;">
              <h2 style="color: #4f46e5; margin-bottom: 20px;">New Contact Form Submission</h2>
              
              <div style="background-color: #fff; padding: 20px; border-radius: 6px; margin-bottom: 20px;">
                <p style="margin: 0 0 15px 0;"><strong>From:</strong> {sender_name}</p>
                <p style="margin: 0 0 15px 0;"><strong>Email:</strong> <a href="mailto:{sender_email}">{sender_email}</a></p>
                <p style="margin: 0 0 15px 0;"><strong>Subject:</strong> {subject}</p>
                <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
                <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">{message_body}</p>
              </div>
              
              <p style="color: #666; font-size: 12px; text-align: center; margin-top: 20px;">
                This email was sent from your Enactus website contact form.
              </p>
            </div>
          </body>
        </html>
        """
        
        # Plain text version
        text = f"""\
New Contact Form Submission

From: {sender_name}
Email: {sender_email}
Subject: {subject}

Message:
{message_body}

---
This email was sent from your Enactus website contact form.
"""
        
        msg.attach(MIMEText(text, 'plain'))
        msg.attach(MIMEText(html, 'html'))
        
        # Send email
        with smtplib.SMTP(smtp_server, smtp_port) as server:
            server.starttls()
            server.login(sender_email_config, sender_password)
            server.send_message(msg)
        
        logger.info(f"Email sent successfully from {sender_email}")
        return True
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        return False

@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/contact", response_model=ContactMessage)
async def submit_contact_form(input: ContactMessageCreate):
    """Submit a contact form message"""
    try:
        # Create contact message object
        contact_msg = ContactMessage(**input.model_dump())
        
        # Save to database
        doc = contact_msg.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        await db.contact_messages.insert_one(doc)
        
        # Send email asynchronously
        asyncio.create_task(asyncio.to_thread(
            send_email,
            contact_msg.name,
            contact_msg.email,
            contact_msg.subject,
            contact_msg.message
        ))
        
        logger.info(f"Contact message received from {contact_msg.email}")
        return contact_msg
    except Exception as e:
        logger.error(f"Error processing contact form: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing contact form: {str(e)}")

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)