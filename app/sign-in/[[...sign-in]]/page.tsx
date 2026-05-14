import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6"
      style={{ backgroundColor: "#0F0E0C" }}
    >
      <div className="flex flex-col items-center gap-2">
        <span style={{ fontSize: "32px", fontFamily: "Georgia, serif", color: "#E8D5B7" }}>
          tokpluk
        </span>
        <span style={{ fontSize: "14px", color: "#4A4845" }}>
          บันทึกชีวิต ติดตามเป้าหมาย
        </span>
      </div>

      <SignIn
        appearance={{
          variables: {
            colorBackground: "#141210",
            colorInputBackground: "#1A1A18",
            colorInputText: "#E8E4DC",
            colorPrimary: "#E8D5B7",
            borderRadius: "10px",
            fontFamily: "Georgia, serif",
          },
          elements: {
            card: "shadow-none border border-[#1E1C1A]",
            headerTitle: "font-normal",
            headerSubtitle: "text-[#6A6460]",
            formButtonPrimary: "bg-[#E8D5B7] text-[#0F0E0C] hover:bg-[#D4C4A8]",
          },
        }}
      />
    </div>
  );
}
