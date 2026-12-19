import { jsPDF } from 'jspdf'
import htmlToImage from 'html-to-image'

export const exportCertificateToPDF = async (
  element: HTMLElement,
  filename: string,
): Promise<void> => {
  if (!element) return

  const dataUrl = await htmlToImage.toPng(element, {
    cacheBust: true,
    pixelRatio: 2,
    width: element.offsetWidth * 2,
    height: element.offsetHeight * 2,
  })

  const img = new Image()
  img.src = dataUrl

  await new Promise<void>((resolve) => {
    img.onload = () => resolve()
  })

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const imgWidth = pageWidth
  const imgHeight = (img.height * imgWidth) / img.width

  let heightLeft = imgHeight
  let position = 0

  pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight)
  heightLeft -= pageHeight

  while (heightLeft > 0) {
    position -= pageHeight
    pdf.addPage()
    pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight
  }

  pdf.save(filename)
}

export const generateCertificateNumber = (): string => {
  const prefix = 'RC'
  const random = Math.random().toString(36).substring(2, 10).toUpperCase()
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  return `${prefix}-${date}-${random}`
}
