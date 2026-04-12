"use client";

import type { AideStat } from "../hooks/useAide";

type Props = {
	stats: AideStat[];
	loading?: boolean;
};


export default function StatsSection({ stats, loading }: Props) {
	if (loading && stats.length === 0) {
		return (
			<div className="mt-8 border-t border-[#e8edf7] pt-6">
				<div className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
					{Array.from({ length: 4 }).map((_, index) => (
						<div key={index} className="skeleton-alive">
							<div className="mx-auto h-6 w-16 rounded bg-[#eef2f8]" />
							<div className="mx-auto mt-2 h-3 w-20 rounded bg-[#eef2f8]" />
						</div>
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="mt-8 border-t border-[#e8edf7] pt-6">
			<div className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
				{stats.map((stat) => (
					<div key={stat.label}>
						<p className="text-[18px] font-extrabold tracking-[-0.02em] text-[#8493c0] lg:text-[21px]">{stat.value}</p>
						<p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b2bdd6]">
							{stat.label}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}