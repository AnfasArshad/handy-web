import React from 'react';
import { AIN_API_MODULES } from '@/data/ain';

function Box({ title, note }: { title: string; note: string }) {
  return (
    <div className="rounded-2xl bg-brand-blue-700 p-5 sm:p-6">
      <p className="text-xl font-bold leading-snug">{title}</p>
      <p className="mt-1 text-brand-blue-100 leading-relaxed">{note}</p>
    </div>
  );
}

/** Line joining two layers of the diagram, labelled with what crosses it. */
function Link({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 pl-8 text-brand-teal-300 font-semibold">
      <span className="h-14 w-1 bg-brand-teal-400" aria-hidden="true" />
      {label}
    </div>
  );
}

export default function Architecture() {
  return (
    <div className="rounded-[1.75rem] bg-brand-blue-800 text-white p-6 sm:p-10 lg:p-14">
      <div className="grid sm:grid-cols-2 gap-4">
        <Box
          title="Masjid app"
          note="For members and admins. Runs in the browser and installs on a phone."
        />
        <Box
          title="Platform console"
          note="For our own team, to set up and support each masjid."
        />
      </div>

      <Link label="Sign-in verified on every request" />

      <div className="rounded-2xl bg-brand-teal-400 text-brand-blue-950 p-5 sm:p-8">
        <p className="text-2xl font-extrabold tracking-tight">One Go service</p>
        <p className="mt-1 text-lg leading-relaxed">
          Split inside by business area, so each part can change on its own
          without the cost of running many services.
        </p>
        <ul className="mt-5 grid min-[400px]:grid-cols-2 lg:grid-cols-4 gap-2">
          {AIN_API_MODULES.map((module) => (
            <li key={module} className="rounded-xl bg-white px-3 sm:px-4 py-2.5 text-[0.95rem] sm:text-base font-semibold">
              {module}
            </li>
          ))}
        </ul>
      </div>

      <Link label="Data and supporting services" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Box title="PostgreSQL" note="All records, with each masjid’s kept apart." />
        <Box title="File storage" note="Bank slips, opened only through links that expire." />
        <Box title="Identity" note="ThunderID runs sign-in and says what each person may do." />
        <Box title="Messaging" note="Text messages and phone notifications." />
      </div>
    </div>
  );
}
