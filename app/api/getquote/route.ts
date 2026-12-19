import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    // Bots often fill every input. Discard these submissions before contacting Gmail.
    if (body?.website_url !== undefined && body.website_url !== '') {
      return NextResponse.json({ success: true, message: 'Message sent successfully.' });
    }
    const contact = body?.kind === 'contact';

    const {
      name,
      email,
      phone,
      company,
      projectType = contact ? 'General inquiry' : '',
      budget,
      timeline,
      message,
    } = body ?? {};

    // Validate required fields
    if (
      ![name, email, projectType, message].every(
        value => typeof value === 'string' && value.trim()
      ) ||
      !/^[^\s@<>,;:?#"]+@[^\s@<>,;:?#"]+\.[^\s@<>,;:?#"]+$/.test(email) ||
      /[\r\n]/.test(name)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please complete all required fields and enter a valid email address.',
        },
        {
          status: 400,
        }
      );
    }

    // Create Gmail transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',

      auth: {
        user: process.env.GMAIL_USER,
        pass: (process.env.GMAIL_APP_PASSWORD || process.env.GMAIL_PASS)?.replace(/\s/g, ''),
      },
    });

    // Send email
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,

      to: 'work.zikrullah@gmail.com',

      replyTo: email,

      subject: contact ? `New contact message - ${name}` : `New Project Quote Request - ${name}`,

      html: contact ? `
        <h1>New contact message</h1>
        <p>Name: ${escapeHtml(name)}</p>
        <p>Email: ${escapeHtml(email)}</p>
        <p>Phone: ${escapeHtml(phone)}</p>
        <div style="white-space:pre-wrap">${escapeHtml(message)}</div>
      ` : `
        <!DOCTYPE html>

        <html>

        <head>
          <meta charset="UTF-8" />
          <title>New Quote Request</title>
        </head>

        <body
          style="
            margin:0;
            padding:0;
            background:#f5f5f5;
            font-family:Arial,Helvetica,sans-serif;
          "
        >

          <div
            style="
              max-width:700px;
              margin:40px auto;
              background:#ffffff;
              border-radius:16px;
              overflow:hidden;
              border:1px solid #e5e5e5;
            "
          >

            <!-- Header -->

            <div
              style="
                background:#000000;
                padding:30px;
                color:#ffffff;
              "
            >

              <h1
                style="
                  margin:0;
                  font-size:28px;
                "
              >
                New Quote Request
              </h1>

              <p
                style="
                  margin:8px 0 0;
                  color:#bdbdbd;
                  font-size:14px;
                "
              >
                New submission from your portfolio website.
              </p>

            </div>


            <!-- Content -->

            <div style="padding:30px;">

              <h2
                style="
                  margin-top:0;
                  font-size:20px;
                "
              >
                Client Information
              </h2>


              <table
                style="
                  width:100%;
                  border-collapse:collapse;
                  font-size:14px;
                "
              >

                <tr>
                  <td
                    style="
                      padding:12px 0;
                      font-weight:bold;
                      width:180px;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    Name
                  </td>

                  <td
                    style="
                      padding:12px 0;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    ${escapeHtml(name)}
                  </td>
                </tr>


                <tr>
                  <td
                    style="
                      padding:12px 0;
                      font-weight:bold;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    Email
                  </td>

                  <td
                    style="
                      padding:12px 0;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    ${escapeHtml(email)}
                  </td>
                </tr>


                <tr>
                  <td
                    style="
                      padding:12px 0;
                      font-weight:bold;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    Phone
                  </td>

                  <td
                    style="
                      padding:12px 0;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    ${escapeHtml(phone || 'Not provided')}
                  </td>
                </tr>


                <tr>
                  <td
                    style="
                      padding:12px 0;
                      font-weight:bold;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    Company
                  </td>

                  <td
                    style="
                      padding:12px 0;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    ${escapeHtml(company || 'Not provided')}
                  </td>
                </tr>


                <tr>
                  <td
                    style="
                      padding:12px 0;
                      font-weight:bold;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    Project Type
                  </td>

                  <td
                    style="
                      padding:12px 0;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    ${escapeHtml(projectType)}
                  </td>
                </tr>


                <tr>
                  <td
                    style="
                      padding:12px 0;
                      font-weight:bold;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    Budget
                  </td>

                  <td
                    style="
                      padding:12px 0;
                      border-bottom:1px solid #eeeeee;
                    "
                  >
                    ${escapeHtml(budget || 'Not specified')}
                  </td>
                </tr>


                <tr>
                  <td
                    style="
                      padding:12px 0;
                      font-weight:bold;
                    "
                  >
                    Timeline
                  </td>

                  <td
                    style="
                      padding:12px 0;
                    "
                  >
                    ${escapeHtml(timeline || 'Not specified')}
                  </td>
                </tr>

              </table>


              <!-- Message -->

              <h2
                style="
                  margin-top:35px;
                  font-size:20px;
                "
              >
                Project Description
              </h2>

              <div
                style="
                  background:#f7f7f7;
                  border-radius:12px;
                  padding:20px;
                  line-height:1.7;
                  font-size:14px;
                  white-space:pre-wrap;
                "
              >
                ${escapeHtml(message)}
              </div>


              <!-- Reply button -->

              <div style="margin-top:30px;">

                <a
                  href="mailto:${escapeHtml(email)}"
                  style="
                    display:inline-block;
                    background:#000000;
                    color:#ffffff;
                    text-decoration:none;
                    padding:14px 22px;
                    border-radius:8px;
                    font-size:14px;
                    font-weight:bold;
                  "
                >
                  Reply to Client
                </a>

              </div>

            </div>


            <!-- Footer -->

            <div
              style="
                padding:20px 30px;
                background:#fafafa;
                border-top:1px solid #eeeeee;
                text-align:center;
                color:#888888;
                font-size:12px;
              "
            >
              Portfolio Get Quote Form
            </div>

          </div>

        </body>

        </html>
      `,
    });

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully.',
    });

  } catch (error) {

    const code = error instanceof Error && 'code' in error ? error.code : 'UNKNOWN';
    console.error('Portfolio email failed', code,
      code === 'EAUTH' ? 'Check GMAIL_USER and the Google App Password.' : '');

    return NextResponse.json(
      {
        success: false,
        message: 'Unable to send your request. Please try again.',
      },
      {
        status: 500,
      }
    );
  }
}


/**
 * Escape HTML characters.
 * This prevents user-submitted form data
 * from being interpreted as HTML in the email.
 */
function escapeHtml(value: unknown) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
