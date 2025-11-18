const WHATSAPP_BASE_URL = 'https://cloudapi.akst.in/api/v1.0/messages';
const WHATSAPP_API_KEY = process.env.WHATSAPP_API_KEY;
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;

interface WhatsAppOTPResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Formats phone number to 12-digit format with country code
 * Examples:
 * - 9876543210 → 919876543210
 * - +919876543210 → 919876543210
 * - 09876543210 → 919876543210
 */
function formatPhoneNumber(phoneNumber: string): string {
  let cleaned = phoneNumber.replace(/\D/g, '');
  
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  
  if (!cleaned.startsWith('91') && cleaned.length === 10) {
    cleaned = '91' + cleaned;
  }
  
  return cleaned;
}

/**
 * Generates a 6-digit OTP
 */
export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Sends OTP via WhatsApp using the configured template
 */
export async function sendWhatsAppOTP(
  phoneNumber: string,
  otp: string
): Promise<WhatsAppOTPResponse> {
  try {
    if (!WHATSAPP_API_KEY || !WHATSAPP_PHONE_NUMBER_ID) {
      console.error('WhatsApp credentials not configured');
      return {
        success: false,
        error: 'WhatsApp service not configured'
      };
    }

    const formattedPhone = formatPhoneNumber(phoneNumber);
    const url = `${WHATSAPP_BASE_URL}/send-template/${WHATSAPP_PHONE_NUMBER_ID}`;
    
    const payload = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: formattedPhone,
      type: 'template',
      template: {
        name: 'otpforcustomer',
        language: {
          code: 'en'
        },
        components: [
          {
            type: 'body',
            parameters: [
              {
                type: 'text',
                text: otp
              }
            ]
          },
          {
            type: 'button',
            sub_type: 'url',
            index: '0',
            parameters: [
              {
                type: 'text',
                text: otp
              }
            ]
          }
        ]
      }
    };

    console.log(`Sending OTP to ${formattedPhone}`);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${WHATSAPP_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('WhatsApp API error:', data);
      return {
        success: false,
        error: data.error || 'Failed to send OTP'
      };
    }

    console.log(`OTP sent successfully to ${formattedPhone}`);
    
    return {
      success: true,
      message: 'OTP sent successfully'
    };

  } catch (error) {
    console.error('Error sending WhatsApp OTP:', error);
    return {
      success: false,
      error: 'Failed to send OTP. Please try again.'
    };
  }
}

/**
 * Verifies if OTP is still valid (not expired)
 */
export function isOTPValid(otpExpiry: Date | undefined): boolean {
  if (!otpExpiry) return false;
  return new Date() < otpExpiry;
}

/**
 * Gets OTP expiry time (5 minutes from now)
 */
export function getOTPExpiry(): Date {
  const expiry = new Date();
  expiry.setMinutes(expiry.getMinutes() + 5);
  return expiry;
}
