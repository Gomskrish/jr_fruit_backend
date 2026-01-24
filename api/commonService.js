/****************************
 Developed by : Trio-S Developer
 File    : commonService.js
 Date    : 07.07.2023
 Purpose : commonService 
 * ********************** */

const constants = require('../constants');
const connectionString = require('../database/connection');
//Connect Postgres
const { Client } = require('pg');
const nodemailer = require('nodemailer');
const qr = require('qrcode');
const fs = require('fs');
const path = require('path')

//insert userlog 
module.exports.insertLogs = async function (user_id, originator) {
  const client = new Client({
    user: connectionString.user,
    host: connectionString.host,
    database: connectionString.database,
    password: connectionString.password,
    port: connectionString.port
  })
  await client.connect()
  try {
    const result = await client.query(`INSERT INTO "tbl_userlog" ("created_by","created_at","task") VALUES($1, CURRENT_TIMESTAMP, $2) RETURNING id`, [user_id, originator]);
    return result.rows[0].id;
  } catch (error) {
    throw new Error(error);
  } finally {
    if (client) { client.end(); }
  }
}



function toBase64(filePath) {
  const img = fs.readFileSync(filePath);

  return Buffer.from(img).toString('base64');
}


sendWhatsappmsg = function (mobile_no, User_id, domainURL) {
  const axios = require("axios");
  const pdf_url = domainURL ? domainURL + `Image/registration_${User_id}.jpeg` : path.join(__dirname, `../images/Image/registration_${User_id}.jpeg`);

  var qs = require('qs');
  var data = qs.stringify({
    "token": "3h9rclzmm0jw2v6h",
    "to": "91" + mobile_no,
    "image": pdf_url,
    "caption": "Sneham IT Connect Expo 2023"
  });

  var config = {
    method: 'post',
    url: 'https://api.ultramsg.com/instance58756/messages/image',
    headers: {  
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    data: data
  };

  axios(config)
    .then(function (response) {
    })
    .catch(function (error) {
    });
}


function toBase64(filePath) {
  const img = fs.readFileSync(filePath);

  return Buffer.from(img).toString('base64');
}

convertPDF = function (regName, User_id, mail_id, mobile_no, domainURL) {
  const nodeHtmlToImage = require('node-html-to-image');
  const puppeteer = { args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-accelerated-2d-canvas', '--no-first-run', '--headless', '--no-zygote', '--disable-gpu'], headless: true, ignoreHTTPSErrors: true };

  const qrOptions = {
    type: 'image/png',
    quality: 0.92,
    margin: 1,
    color: {
      dark: '#000',   // Dark color of QR modules
      light: '#FFF'   // Light color of QR background
    }
  };

  let QRcode = "";
  let QRMailcode = "";
  if (User_id) {
    qr.toFile(`images/QRCode/qrcode_${User_id}.png`, User_id.toString(), qrOptions, (error) => {
      if (error) {
        console.error('Error generating QR code:', error);
      }
      else {


        const image = toBase64(path.join(__dirname, `../images/QRCode/qrcode_${User_id}.png`));
        const withPrefixQR = 'data:image/png;base64,' + image;

        QRcode = `<div style="padding-top: 16px;">
     <img src="${withPrefixQR}" alt="QR Code" width="80" height="auto">
   </div>`

        QRMailcode = `<div style="padding-top: 16px;">
    <img src="cid:qrcode@your-email.com" alt="QR Code" width="80" height="auto">
  </div>`

        const logoImage = toBase64(path.join(__dirname, '../images/IT Conect Logo_page.jpg'));
        const withPrefixLogo = 'data:image/png;base64,' + logoImage;

        const bg_image = toBase64(path.join(__dirname, `../images/Background.jpg`));
        const withPrefixBg = 'data:image/png;base64,' + bg_image;

        const htmlTemplate = `
          <!DOCTYPE html>
          <html>
          <head>
          <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
          <style>
                .fn-family {
                  font-family: "Google Sans",Roboto,RobotoDraft,Helvetica,Arial,sans-serif;
                }
        
                .div_column {
                  font-size: 13px;
                  padding-top: 16px;
                }
              </style>
          </head>
          <body>
          <div style="line-height: 1.0; flex" class="fn-family">
          <div style="font-size: 16px;">Dear ${regName}, </div>
          <div class="div_column"> 
            <div><b>Congratulations!!! </b></div>
            <span>You have been successfully registered to the Sneham IT Connect Expo 2023.
            </span>
                ${QRMailcode}
            <span style="font-size: 10px;">Registration Code - Need to Show @ the entry</span>
            <div style="padding-top: 20px;">Date of the event <b>9th & 10th Sep 2023.</b></div>
            <span>Venue : <b>Chennai Trade Center, Nandambakkam.</b></span>
            <div style="padding-top: 20px;">Looking forward to welcoming.</div>
          </div>
          <div style="text-align:left;line-height: 1.2; 
          padding-top: 22px;">Regards,</div>
          <div style="text-align:left;line-height: 1.2;">Sneham IT Association</div>
          <img src="cid:logoImg@your-email.com" alt="Logo" style="width: 9pc;">
          </div>
          </body>
          </html>
        `;

        const htmlToImg = `<!DOCTYPE html>
          <html>
          <head>
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <style>
          .card {
            width: 100%;
            padding-top:10px;
          }

          .fn-family {
            font - family: "Google Sans",Roboto,RobotoDraft,Helvetica,Arial,sans-serif;
          }
          </style>
          </head>
          <body style = "padding:30px; width: 40%; background-image:url('${withPrefixBg}'); background-repeat: no-repeat;  background-size: 60% 100%;" class="fn-family">
          
          <div style="font-size: 16px;">Hi ${regName},</div>
          <div style = "font-size: 13px;  padding-top:15px;">Thank you for registration.</div>
          
          <div class="card" style="font-size: 13px;">
            <img src="${withPrefixQR}" alt="QR Code" width="80" height="auto">
            <div class="container">
              <span style="font-size: 10px;">Registration Code - Need to Show @ the entry</span>
              <div style="padding-top: 20px;">Date of the event <b>9th & 10th Sep 2023.</b></div>
              <span>Venue : <b>Chennai Trade Center, Nandambakkam.</b></span>
            </div>
          </div>
          
          </body>
          </html> 
   `
        sendMail(regName, User_id, mail_id, htmlTemplate);

        nodeHtmlToImage({
          output: `images/Image/registration_${User_id}.jpeg`,
          html: htmlToImg,
          puppeteerArgs: puppeteer
        }).then(() => {
          sendWhatsappmsg(mobile_no, User_id, domainURL);
        });
      }
    });
  }
}

sendMail = function (regName, User_id, mail_id, htmlTemplate) {
  var transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: '19701605@vvvcollege.org',
      pass: 'zsgcuukujplvgxsv'
    }
  });

  var mailOptions = {
    from: 'Sneham IT Connect Expo 2023<noreply.SnehamIT@gmail.com>',
    to: mail_id,
    subject: 'Thank you for registration',
    html: htmlTemplate,
    attachments: [
      {
        path: `images/QRCode/qrcode_${User_id}.png`,  // Replace with actual path to the QR code image
        cid: 'qrcode@your-email.com'
      },
      {
        path: 'images/IT Conect Logo_page.jpg',  // Replace with actual path to the QR code image
        cid: 'logoImg@your-email.com'
      }
    ]
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
    } else {
    }
  });
}

module.exports = { sendWhatsappmsg, convertPDF, sendMail };