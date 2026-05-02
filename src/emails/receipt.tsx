import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from "@react-email/components";

export interface ReceiptEmailProps {
  appName: string;
  amountFormatted: string;
  planName: string;
  invoiceUrl?: string;
}

export default function ReceiptEmail({
  appName,
  amountFormatted,
  planName,
  invoiceUrl,
}: ReceiptEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>
        Your {appName} receipt for {planName}
      </Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Thanks for your payment 💳</Heading>
          <Text style={text}>
            We&apos;ve received <strong>{amountFormatted}</strong> for the{" "}
            <strong>{planName}</strong> plan.
          </Text>
          {invoiceUrl && (
            <Text style={text}>
              <a href={invoiceUrl}>View your invoice</a>
            </Text>
          )}
          <Hr style={hr} />
          <Text style={footer}>{appName} · Automated receipt</Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = { backgroundColor: "#f6f9fc", fontFamily: "Inter, sans-serif" };
const container = {
  backgroundColor: "#ffffff",
  margin: "40px auto",
  padding: "32px",
  maxWidth: "560px",
  borderRadius: "8px",
};
const h1 = { fontSize: "24px", fontWeight: 700 as const, margin: "0 0 16px" };
const text = { fontSize: "15px", lineHeight: "24px", color: "#374151" };
const hr = { borderColor: "#e5e7eb", margin: "24px 0" };
const footer = { color: "#9ca3af", fontSize: "12px" };
