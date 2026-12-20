import { formatDate } from "@/lib/format";
import type { Order } from "@/types/order";

function money(value: number): string {
  const text: string = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  return `BDT ${text}`;
}

export async function downloadInvoice(order: Order): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const left = 20;
  const right = 190;

  // header band
  doc.setFillColor(22, 101, 52);
  doc.rect(0, 0, 210, 40, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("KrishiHaat", left, 22);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Farm-to-Home Harvest Pre-Order Platform", left, 29);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("INVOICE", right, 24, { align: "right" });

  // billed to (left) and invoice details (right)
  doc.setFontSize(9);
  doc.setTextColor(110, 110, 110);
  doc.text("BILLED TO", left, 54);
  doc.text("INVOICE DETAILS", 110, 54);

  doc.setTextColor(30, 30, 30);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(order.buyerName, left, 61);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(order.buyerEmail, left, 67);
  doc.text(order.buyerPhone, left, 73);
  const addressLines: string[] = doc.splitTextToSize(
    `${order.deliveryAddress}, ${order.deliveryDistrict}`,
    80,
  );
  doc.text(addressLines, left, 79);

  const details: [string, string][] = [
    ["Invoice no.", order.tranId],
    ["Invoice date", formatDate(order.createdAt, "en")],
    ["Harvest date", formatDate(order.harvestDate, "en")],
    ["Payment", "Paid (Stripe)"],
    ["Sold by", order.farmName],
  ];
  details.forEach(([label, value]: [string, string], index: number): void => {
    const rowY: number = 61 + index * 6;
    doc.setTextColor(110, 110, 110);
    doc.text(label, 110, rowY);
    doc.setTextColor(30, 30, 30);
    doc.text(value, right, rowY, { align: "right" });
  });

  // items table
  const tableTop = 108;
  doc.setFillColor(238, 242, 238);
  doc.rect(left, tableTop, right - left, 9, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(30, 30, 30);
  doc.text("Item", left + 3, tableTop + 6);
  doc.text("Qty", 122, tableTop + 6, { align: "right" });
  doc.text("Unit price", 154, tableTop + 6, { align: "right" });
  doc.text("Amount", right - 3, tableTop + 6, { align: "right" });

  const subtotal: number = order.totalAmount - order.deliveryCharge;
  const itemLines: string[] = doc.splitTextToSize(
    `${order.batchTitle} (${order.cropName})`,
    80,
  );

  doc.setFont("helvetica", "normal");
  let rowY: number = tableTop + 17;
  doc.text(itemLines, left + 3, rowY);
  doc.text(`${order.quantityKg} kg`, 122, rowY, { align: "right" });
  doc.text(money(order.pricePerKg), 154, rowY, { align: "right" });
  doc.text(money(subtotal), right - 3, rowY, { align: "right" });

  rowY += Math.max(itemLines.length, 1) * 5 + 5;
  doc.text("Delivery charge", left + 3, rowY);
  doc.text(money(order.deliveryCharge), right - 3, rowY, { align: "right" });

  rowY += 7;
  doc.setDrawColor(200, 200, 200);
  doc.line(left, rowY, right, rowY);

  rowY += 9;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Total paid", left + 3, rowY);
  doc.setTextColor(22, 101, 52);
  doc.text(money(order.totalAmount), right - 3, rowY, { align: "right" });

  // footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(110, 110, 110);
  doc.text("Thank you for buying directly from farmers.", 105, 276, {
    align: "center",
  });
  doc.text(
    "This is a computer-generated invoice and needs no signature.",
    105,
    282,
    {
      align: "center",
    },
  );

  doc.save(`KrishiHaat-invoice-${order.tranId}.pdf`);
}
