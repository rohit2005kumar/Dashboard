const invoiceData = {
    invoiceNo: "AYM-20260718-0001",
    orderId: "ORD-94827561",
    orderDate: "18 Jul 2026",
    paymentMethod: "UPI",
    paymentStatus: "Paid",

    seller: {
        company: "Ayurmeda Healthcare Pvt. Ltd.",
        address: "Sector 62, Noida, Uttar Pradesh - 201309",
        phone: "+91 98765 43210",
        email: "support@ayurmeda.com",
        gstin: "09ABCDE1234F1Z5",
    },

    customer: {
        name: "Rohit Kumar",
        phone: "+91 91234 56789",
        email: "rohitkumar@gmail.com",
        address:
            "House No. 121, Shyam Giri Colony, Delhi - 110094",
    },

    items: [
        {
            id: 1,
            product: "Ashwagandha Capsules (60 Capsules)",
            quantity: 2,
            price: 349,
            total: 698,
        },
        {
            id: 2,
            product: "Tulsi Immunity Drops (30ml)",
            quantity: 1,
            price: 249,
            total: 249,
        },
        {
            id: 3,
            product: "Neem Tablets (90 Tablets)",
            quantity: 1,
            price: 299,
            total: 299,
        },
        {
            id: 4,
            product: "Giloy Juice (500ml)",
            quantity: 2,
            price: 199,
            total: 398,
        },
    ],

    summary: {
        subtotal: 1644,
        discount: 150,
        shipping: 49,
        gst: 74.65,
        grandTotal: 1617.65,
    },
};
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../assets/logo.png"; // Change the path
const downloadInvoice = () => {
    const doc = new jsPDF();

    // ======= Logo =======
    const img = new Image();
    img.src = logo;

    img.onload = () => {
        // Logo
        doc.addImage(img, "PNG", 15, 10, 20, 20);

        // Company Name details
        doc.setFontSize(20)
        doc.setFont("times")
        doc.setTextColor(0, 255, 0)
        doc.text("AyurDravya", 80, 20)
        doc.setTextColor(0, 0, 0)
        doc.setFont('serif')
        doc.setFontSize(10)
        doc.text('Healthcare & Wellness Store', 80, 30)

        // invoice details
        let x = 10;
        let y = 40

        doc.setFontSize(10)
        doc.setFont("helvetica", "normal")
        doc.text(`InvoiceNo: ${invoiceData.invoiceNo}`, x, y)
        doc.text(`OrderId: ${invoiceData.orderId}`, x, y += 5)
        doc.text(`PaymentMethod: ${invoiceData.paymentMethod}`, x, y += 5)
        doc.text(`OrderDate: ${invoiceData.orderDate}`, x, y += 5)
        doc.text(`PaymentStatus:${invoiceData.paymentStatus}`, x, y += 5)
        // sellers details
         doc.setFont("helvetica", "normal")
        doc.text(`Company: ${invoiceData.seller.company}`, x, y+=15)
        doc.text(`Address: ${invoiceData.seller.address}`, x, y += 5)
        doc.text(`Phone: ${invoiceData.seller.phone}`, x, y += 5)
        doc.text(`Email: ${invoiceData.seller.email}`, x, y += 5)
        doc.text(`gstin:${invoiceData.seller.gstin}`, x, y += 5)
        // customer details
        doc.setFont('times','bold')
        doc.text('Bill To:',x,y+=5)
        doc.setFont("times",'normal')
        doc.text(`${invoiceData.customer.name}`,x,y+=10)
        doc.text(`${invoiceData.customer.phone}`,x,y+=5)
        doc.text(`${invoiceData.customer.email}`,x,y+=5)
        doc.text(`${invoiceData.customer.address}`,x,y+=5)
//  table of products
autoTable(doc,{
    startY:140,
    theme:'grid',
    head:[['Product','Quantity','Price','Total']],
    body:invoiceData.items.map((item)=>[item.product,item.quantity,item.price,item.total])

})
// total bills

const pageWidth = doc.internal.pageSize.getWidth();
 y = 120;


doc.text("Subtotal", 20, y);
doc.text(`${invoiceData.summary.subtotal}`, pageWidth - 20, y, { align: "right" });

y += 10;

doc.text("Discount", 20, y);
doc.text(`${invoiceData.summary.discount}`, pageWidth - 20, y, { align: "right" });

y += 10;

doc.text("Shipping", 20, y);
doc.text(`${invoiceData.summary.shipping}`, pageWidth - 20, y, { align: "right" });

y += 10;

doc.setFont("helvetica", "bold");
doc.text("Grand Total", 20, y);
doc.text(`${invoiceData.summary.total}`, pageWidth - 20, y, { align: "right" });


        // Footer
        doc.setTextColor(100);

        doc.setFontSize(11);

        doc.text(
            "Thank you for shopping with Ayurmeda!",
            15,
            280
        );

        doc.save("Invoice.pdf");
    };
};
export default downloadInvoice;


// -------------------------------------------------------------
//                         AYURMEDA
//               Healthcare & Wellness Store

// Invoice No : AYM-20260718-0001
// Order ID   : ORD-94827561
// Date       : 18 Jul 2026
// Payment    : Paid (UPI)

// Bill To:
// Rohit Kumar
// House No. 121, Shyam Giri Colony
// Delhi - 110094

// -------------------------------------------------------------
// Product                              Qty   Price      Total
// -------------------------------------------------------------
// Ashwagandha Capsules (60)             2    ₹349       ₹698
// Tulsi Immunity Drops (30ml)           1    ₹249       ₹249
// Neem Tablets (90)                     1    ₹299       ₹299
// Giloy Juice (500ml)                   2    ₹199       ₹398
// -------------------------------------------------------------
// Subtotal                                        ₹1644.00
// Discount                                        -₹150.00
// Shipping                                          ₹49.00
// GST (5%)                                          ₹74.65
// -------------------------------------------------------------
// Grand Total                                     ₹1617.65
// -------------------------------------------------------------

// Thank you for shopping with Ayurmeda!
// Visit Again.