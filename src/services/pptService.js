const pptxgen = require("pptxgenjs");

async function createPresentation(topic) {
  const pptx = new pptxgen();

  pptx.layout = "LAYOUT_WIDE";

  let slide = pptx.addSlide();

  slide.addText(topic, {
    x: 1,
    y: 1,
    w: 8,
    h: 1,
    fontSize: 28,
    bold: true
  });

  const fileName = `presentation-${Date.now()}.pptx`;

  await pptx.writeFile({ fileName });

  return fileName;
}

module.exports = { createPresentation };