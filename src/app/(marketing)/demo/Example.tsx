"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

export default function Example() {
  const [hours, setHours] = useState(8);
  const [state, setState] = useState("Pending");
  function decide(value: string) {
    setState(value);
    track({name:"demo_used",calculator:"demo"});
  }
  return <section className="my-7 rounded-2xl border border-ink-200 bg-white p-6 shadow-sm">
    <p className="text-sm text-ink-600">Sample employee · Avery · Vacation</p>
    <h2 className="my-3 text-xl">Review a time-off request</h2>
    <label className="block text-sm font-medium" htmlFor="hours">Requested leave</label>
    <select id="hours" className="mt-2 w-full rounded-lg border border-ink-200 p-3" value={hours}
      onChange={e => {setHours(Number(e.target.value));setState("Pending");}}>
      <option value={4}>Half day · 4 hours</option><option value={8}>One day · 8 hours</option><option value={16}>Two days · 16 hours</option>
    </select>
    <div className="my-5 rounded-xl bg-brand-50 p-5 text-brand-900" aria-live="polite">
      <p>{state} · {hours} hours requested</p>
      <p className="my-2 text-3xl font-semibold">{40 - (state === "Approved" ? hours : 0)} hours left</p>
      <p className="text-sm">32 opening + 8 earned − {state === "Approved" ? hours : 0} approved</p>
    </div>
    <div className="flex flex-wrap gap-3">
      {state === "Pending" ? <><Button onClick={()=>decide("Approved")}>Approve</Button>
        <Button variant="secondary" onClick={()=>decide("Declined")}>Decline</Button></> :
        <Button variant="secondary" onClick={()=>setState("Pending")}>Reset request</Button>}
    </div>
  </section>;
}
