// Buying desks, shelves and materials is documented in the 都留市 case (blog 34).
// Collecting what cannot be resold, and disposal, wait for the client's answer.
const COVERAGE = [
  "機械の買取",
  "機械の撤去・搬出（配管・配線の処理、床アンカーの撤去・補修を含む）",
  "清掃",
  "机・棚・工具・材料などの買取（再販できるもの）",
];

export const CoverageSection = () => (
  <section className="bg-white pb-20">
    <div className="fs-container mx-auto max-w-6xl px-5">
      <h2 className="mb-8 text-center text-3xl font-bold text-factory-teal">
        ハディズで対応すること
      </h2>
      <table className="w-full border-collapse overflow-hidden rounded-lg text-left md:text-lg">
        <thead className="bg-factory-teal text-white">
          <tr>
            <th scope="col" className="p-4 md:px-6">内容</th>
            <th scope="col" className="w-28 p-4 text-center md:w-48">対応</th>
          </tr>
        </thead>
        <tbody>
          {COVERAGE.map((work) => (
            <tr key={work} className="border-b border-factory-sky/30 bg-factory-sky50">
              <th scope="row" className="p-4 font-medium md:px-6">{work}</th>
              <td className="p-4 text-center font-bold text-factory-teal">ハディズ</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
