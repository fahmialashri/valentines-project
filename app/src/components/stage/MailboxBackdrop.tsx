export default function MailboxBackdrop() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.08),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(0,0,0,.22),transparent_45%),linear-gradient(180deg,#4a0c17,#20060b)]" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,.25),transparent_35%)]" />

      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-[220px] md:w-[300px]">
          <div className="h-[70px] md:h-[95px] rounded-t-[48px] bg-[#b21c2c] shadow-[0_20px_60px_rgba(0,0,0,.35)]" />
          <div className="h-[70px] md:h-[92px] bg-[#cf2636]" />

          <div className="absolute left-1/2 top-[88px] md:top-[120px] -translate-x-1/2 w-[170px] md:w-[235px] h-[26px] md:h-[34px] rounded-md bg-[#8f1623] border border-white/10" />

          <div className="h-[90px] md:h-[120px] bg-[#e03b4a] flex items-center justify-center">
            <p className="text-[14px] md:text-[18px] font-semibold tracking-wide text-white/85">
              Mailbox
            </p>
          </div>

          <div className="h-[70px] md:h-[90px] bg-[#cf2636] grid place-items-center">
            <div className="w-[120px] md:w-[160px] h-[46px] md:h-[60px] bg-white/15 rounded-lg border border-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}
