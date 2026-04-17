"use client";

import { useState, useEffect } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import { Order } from "@/types/order-types"; // Adjust path to your types

// --- PDF Stylesheet (No Tailwind allowed here, uses React Native style CSS) ---
const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: "Helvetica", color: "#1c1917" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e7e5e4",
    paddingBottom: 20,
    marginBottom: 30,
  },
  brandName: { fontSize: 24, fontWeight: "bold", color: "#d97706" },
  companyInfo: {
    fontSize: 10,
    color: "#78716c",
    marginTop: 5,
    lineHeight: 1.5,
  },
  invoiceTitle: {
    fontSize: 20,
    color: "#a8a29e",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  invoiceDetails: {
    fontSize: 10,
    color: "#78716c",
    marginTop: 5,
    textAlign: "right",
  },
  boldText: { fontWeight: "bold", color: "#1c1917", fontSize: 12 },

  billingBox: {
    backgroundColor: "#fafaf9",
    padding: 15,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#f5f5f4",
    marginBottom: 30,
  },
  billingTitle: {
    fontSize: 10,
    color: "#a8a29e",
    textTransform: "uppercase",
    marginBottom: 5,
  },
  billingText: { fontSize: 11, color: "#57534e", marginTop: 3 },

  table: { width: "100%", marginBottom: 30 },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderBottomColor: "#e7e5e4",
    paddingBottom: 8,
    marginBottom: 8,
  },
  tableHeaderCell: {
    fontSize: 10,
    color: "#78716c",
    textTransform: "uppercase",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f4",
    paddingVertical: 10,
  },
  tableCell: { fontSize: 11, color: "#1c1917" },

  col1: { width: "50%" },
  col2: { width: "15%", textAlign: "center" },
  col3: { width: "15%", textAlign: "right" },
  col4: { width: "20%", textAlign: "right", fontWeight: "bold" },

  itemDesc: { fontSize: 9, color: "#78716c", marginTop: 3 },

  totalsArea: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  totalsBox: { width: 200 },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  totalText: { fontSize: 11, color: "#57534e" },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#e7e5e4",
    paddingTop: 10,
    marginTop: 5,
  },
  grandTotalText: { fontSize: 14, fontWeight: "bold", color: "#1c1917" },

  footer: {
    position: "absolute",
    bottom: 40,
    left: 40,
    right: 40,
    textAlign: "center",
    borderTopWidth: 1,
    borderTopColor: "#f5f5f4",
    paddingTop: 20,
  },
  footerText: { fontSize: 10, color: "#a8a29e", marginBottom: 3 },
});

// --- The PDF Document Template ---
const InvoiceDocument = ({ order }: { order: Order }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brandName}>Jewels</Text>
          <Text style={styles.companyInfo}>Subash Jewellers</Text>
          <Text style={styles.companyInfo}>Bhagalpur, Bihar</Text>
          <Text style={styles.companyInfo}>support@jewels.com</Text>
        </View>
        <View>
          <Text style={styles.invoiceTitle}>Invoice</Text>
          <Text style={[styles.boldText, { marginTop: 8, textAlign: "right" }]}>
            #{order.orderNumber}
          </Text>
          <Text style={styles.invoiceDetails}>
            Date: {new Date(order.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </View>

      {/* Billing Details */}
      <View style={styles.billingBox}>
        <Text style={styles.billingTitle}>Billed To</Text>
        <Text style={styles.boldText}>
          {order.shippingAddress.name || "Valued Customer"}
        </Text>
        <Text style={styles.billingText}>{order.shippingAddress.line1}</Text>
        <Text style={styles.billingText}>
          {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
          {order.shippingAddress.postalCode}
        </Text>
        <Text style={styles.billingText}>
          {order.shippingAddress.country || "India"}
        </Text>
      </View>

      {/* Table Header */}
      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHeaderCell, styles.col1]}>
            Item Description
          </Text>
          <Text style={[styles.tableHeaderCell, styles.col2]}>Qty</Text>
          <Text style={[styles.tableHeaderCell, styles.col3]}>Price</Text>
          <Text style={[styles.tableHeaderCell, styles.col4]}>Total</Text>
        </View>

        {/* Table Rows */}
        {order.items.map((item) => (
          <View key={item.id} style={styles.tableRow}>
            <View style={styles.col1}>
              <Text style={styles.boldText}>{item.variant.product.name}</Text>
              <Text style={styles.itemDesc}>Variant: {item.variant.name}</Text>
            </View>
            <Text style={[styles.tableCell, styles.col2]}>{item.quantity}</Text>
            <Text style={[styles.tableCell, styles.col3]}>
              ₹{item.price.toLocaleString()}
            </Text>
            <Text style={[styles.tableCell, styles.col4]}>
              ₹{(item.price * item.quantity).toLocaleString()}
            </Text>
          </View>
        ))}
      </View>

      {/* Totals */}
      <View style={styles.totalsArea}>
        <View style={styles.totalsBox}>
          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Subtotal</Text>
            <Text style={styles.totalText}>
              ₹
              {order.subtotal?.toLocaleString() ||
                order.totalAmount.toLocaleString()}
            </Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Tax</Text>
            <Text style={styles.totalText}>₹0.00</Text>
          </View>
          <View style={styles.grandTotalRow}>
            <Text style={styles.grandTotalText}>Total</Text>
            <Text style={styles.grandTotalText}>
              ₹{order.totalAmount.toLocaleString()}
            </Text>
          </View>
        </View>
      </View>

      {/* Footer Note */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Thank you for shopping with Jewels.
        </Text>
        <Text style={styles.footerText}>
          This is a computer-generated document and requires no signature.
        </Text>
      </View>
    </Page>
  </Document>
);

// --- The Button Component ---
export default function InvoiceGenerator({ order }: { order: Order }) {
  const [isClient, setIsClient] = useState(false);

  // Prevent hydration errors by ensuring this only renders on the client
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <Button
        variant="outline"
        size="sm"
        disabled
        className="text-stone-700 border-stone-200"
      >
        <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Preparing...
      </Button>
    );
  }

  return (
    <PDFDownloadLink
      document={<InvoiceDocument order={order} />}
      fileName={`Jewels_Invoice_${order.orderNumber}.pdf`}
    >
      {/* PDFDownloadLink passes down 'loading' implicitly, so we use a render prop */}
      {({ loading }) => (
        <Button
          variant="outline"
          size="sm"
          disabled={loading}
          className="text-stone-700 hover:text-stone-900 border-stone-200"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Download className="h-4 w-4 mr-2" />
          )}
          {loading ? "Generating PDF..." : "Download Invoice"}
        </Button>
      )}
    </PDFDownloadLink>
  );
}
