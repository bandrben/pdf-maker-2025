const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Helper functions to generate random business text and fake PII
function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateBusinessText() {
  const subjects = [
    "lease agreement", "tenant improvement", "property management", "CAM charges", "rental rates", "broker commissions",
    "market trends", "vacancy rates", "renewal options", "gross lease", "net lease", "triple net lease", "subleasing",
    "anchor tenants", "build-to-suit", "lease escalation", "rent abatement", "investment analysis", "portfolio strategy",
    "lease negotiation", "space utilization", "tenant retention", "property appraisal", "due diligence", "amortization",
    "occupancy costs", "legal compliance", "zoning regulations", "site selection", "lease termination", "revenue projections"
  ];
  const verbs = [
    "discussed", "reviewed", "analyzed", "negotiated", "finalized", "scheduled", "estimated", "calculated", "projected", "evaluated",
    "considered", "approved", "implemented", "updated", "presented", "prepared", "received", "submitted", "recommended", "identified"
  ];
  const objects = [
    "in the context of", "for the purpose of", "with respect to", "regarding", "in accordance with", "as part of",
    "in relation to", "to maximize", "to minimize", "to ensure", "to facilitate", "to enhance", "to comply with"
  ];
  const extras = [
    "the client portfolio", "the projected occupancy", "lease renewal terms", "the commercial space", "the annual revenue",
    "investment goals", "the market analysis", "property valuation", "tenant requirements", "broker recommendations",
    "the escalation clause", "the cost breakdown", "property tax implications", "the zoning ordinances", "future expansion"
  ];
  let text = '';
  const sentenceCount = Math.floor(Math.random() * 11) + 15; // 15-25 sentences
  for (let i = 0; i < sentenceCount; i++) {
    text += `The ${randomElement(subjects)} was ${randomElement(verbs)} ${randomElement(objects)} ${randomElement(extras)}.\n`;
    if (i % 5 === 4) text += '\n';
  }
  return text;
}

function generateFakePII(index) {
  const ssn = `${100 + Math.floor(Math.random() * 900)}-${10 + Math.floor(Math.random() * 90)}-${1000 + Math.floor(Math.random() * 9000)}`;
  const bankAcct = `${Math.floor(Math.random() * 90000000) + 10000000}${Math.floor(Math.random() * 9000) + 1000}`;
  const routing = `${Math.floor(Math.random() * 900000000) + 100000000}`;
  const phone = `(${200 + Math.floor(Math.random() * 800)}) ${200 + Math.floor(Math.random() * 800)}-${1000 + Math.floor(Math.random() * 9000)}`;
  const email = `john.doe${1000 + index}@example.com`;
  const address = `${100 + Math.floor(Math.random() * 9900)} Main St, Suite ${100 + Math.floor(Math.random() * 900)}, Cityville, ST ${10000 + Math.floor(Math.random() * 90000)}`;
  return (
    `Sample Personal Information:\n` +
    `    Name: John Doe\n` +
    `    SSN: ${ssn}\n` +
    `    Bank Account: ${bankAcct}\n` +
    `    Routing Number: ${routing}\n` +
    `    Phone: ${phone}\n` +
    `    Email: ${email}\n` +
    `    Address: ${address}\n`
  );
}


// Main loop to generate PDFs
async function generatePDFs(max) {
  console.log(`Starting generating ${max} PDF files...`);
  const outputDir = path.resolve(__dirname, `output_pdfs_${max}`);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  for (let i = 1; i <= max; i++) {
    const doc = new PDFDocument;
    const filename = `TestFile${i.toString().padStart(4, '0')}.pdf`;
    const filePath = path.join(outputDir, filename);
    const stream = fs.createWriteStream(filePath);

    doc.pipe(stream);

    doc.fontSize(14).text('Sample Business Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(generateBusinessText());
    doc.moveDown();
    doc.fontSize(12).text(generateFakePII(i));

    doc.end();

    // Optionally show progress
    if (i % 100 === 0) {
      console.log(`Generated ${i} / ${max} PDFs`);
    }
  }
  console.log(`Finished generating ${max} PDF files.`);
}


generatePDFs(10);
generatePDFs(100);
generatePDFs(1000);
generatePDFs(5000);
