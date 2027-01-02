/** A detail the client has not confirmed yet. Must be replaced before this version goes live. */
export const Tbd = ({ children }: { children?: React.ReactNode }) => (
  <span className="inline-block rounded border border-dashed border-amber-600 bg-amber-100 px-2 py-0.5 text-sm font-bold text-amber-900">
    {children && <>{children}：</>}確認中
  </span>
);
