// Shared who-sees table. Privacy renders it. For-teams uses the role switcher instead.

export function WhoSeesTable({
  head,
  rows,
}: {
  head: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="glass min-w-0 rounded-[28px] p-5 sm:p-8 lg:p-10">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr>
            {head.map((label, index) => (
              <th
                key={label}
                scope="col"
                className={`break-words pb-3 pr-4 text-left font-mono text-sm tracking-[0.18em] text-mint ${index === 0 ? "w-2/5" : ""}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-white/10">
              <th scope="row" className="w-2/5 break-words py-4 pr-4 align-top font-serif text-xl text-foam sm:text-2xl">
                {row[0]}
              </th>
              <td className="break-words py-4 align-top text-mist sm:text-lg">{row[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
