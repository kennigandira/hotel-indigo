import React from 'react';
import { CapacityChartProps } from '@/app/lib/types';

const CAPACITY_CHART_TITLE = 'CAPACITY CHART';
const TABLE_HEADERS = {
  venue: 'Venue',
  height: 'Height(M)',
  length: 'Length(M)',
  width: 'Width(M)',
  size: 'Size in SQM',
};

export function CapacityChart({ sections }: CapacityChartProps) {
  return (
    <section className="py-[5rem] bg-primary">
      <h1 className="uppercase text-white text-[2.2rem] text-center mb-[20px] font-primary font-light">
        {CAPACITY_CHART_TITLE}
      </h1>

      <div className="container mx-auto font-primary font-light overflow-x-scroll">
        <table className="w-[1100px] sm:w-full overflow-x-scroll">
          <thead className="bg-secondary text-white">
            <tr className="uppercase">
              <th className="font-light text-left p-3 border-[1px] border-[#eee] w-[40%]">
                {TABLE_HEADERS.venue}
              </th>
              <th className="font-light text-left p-3 border-[1px] border-[#eee]">
                {TABLE_HEADERS.height}
              </th>
              <th className="font-light text-left p-3 border-[1px] border-[#eee]">
                {TABLE_HEADERS.length}
              </th>
              <th className="font-light text-left p-3 border-[1px] border-[#eee]">
                {TABLE_HEADERS.width}
              </th>
              <th className="font-light text-left p-3 border-[1px] border-[#eee]">
                {TABLE_HEADERS.size}
              </th>
            </tr>
          </thead>
          <tbody>
            {sections.map((section, sectionIdx) => (
              <React.Fragment key={section.sectionType}>
                <tr>
                  <td
                    className="uppercase bg-white text-body p-3 text-center border-[1px] border-[#eee]"
                    colSpan={5}
                  >
                    {section.sectionType}
                  </td>
                </tr>
                {section.venues.map((venue, venueIdx) => (
                  <tr key={`${sectionIdx}-${venueIdx}`}>
                    <td className="p-3 bg-white text-body border-[1px] border-[#eee]">
                      {venue.name}
                    </td>
                    <td className="p-3 bg-white text-body border-[1px] border-[#eee] text-center">
                      {venue.height}
                    </td>
                    <td className="p-3 bg-white text-body border-[1px] border-[#eee] text-center">
                      {venue.length}
                    </td>
                    <td className="p-3 bg-white text-body border-[1px] border-[#eee] text-center">
                      {venue.width}
                    </td>
                    <td className="p-3 bg-white text-body border-[1px] border-[#eee] text-center">
                      {venue.sizeInSqm}
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
