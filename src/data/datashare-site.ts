// Content for the interactive DataShare homepage in the case study (SiteExplorer).
// Menus are the real navigation of the tested first build and the launched site; tags mark
// what changed between them. Search and data-page values are from screenshots of the live site.

export type Item = { name: string; tag?: string; children?: Item[] };
export type Menu = { name: string; tag?: string; items: Item[] };
export type Version = { id: "first" | "final"; label: string; menus: Menu[] };

const resources: Item[] = [
	{ name: "Website Tutorial and FAQ" },
	{ name: "Vision Santa Cruz Pillars" },
	{ name: "Reports and Publications" },
	{ name: "Resource Map" },
	{ name: "Fiscal Budget" },
	{ name: "Funding Opportunities" },
];

export const versions: Version[] = [
	{
		id: "first",
		label: "First iteration",
		menus: [
			{
				name: "Data",
				items: [
					{ name: "Community Well-Being Dashboards" },
					{ name: "Indicators by Location Level" },
					{ name: "Demographics Dashboard", tag: "Renamed" },
					{ name: "Environmental Health Maps" },
					{ name: "SocioNeeds Index Suite" },
					{ name: "Healthy People 2030 Progress Tracker" },
					{ name: "Add Your Data", tag: "Moved down" },
				],
			},
			{
				name: "Local Priorities",
				items: [
					{ name: "County Strategic Plan" },
					{ name: "Community Health Improvement Plan" },
					{
						name: "Coalitions",
						tag: "Gone in final",
						children: [
							{ name: "Cradle to Career (C2C)" },
							{ name: "Oral Health Access" },
							{ name: "SafeRx" },
							{ name: "Safety Net Clinic Coalition" },
							{ name: "Thrive By Five" },
							{ name: "Tri-County Opioid Dashboard" },
						],
					},
				],
			},
			{ name: "Resources", items: resources },
			{
				name: "About",
				items: [
					{ name: "Mission, Vision, Values" },
					{ name: "Our Partners" },
					{ name: "Newsletter" },
					{ name: "Contact" },
				],
			},
		],
	},
	{
		id: "final",
		label: "Final site",
		menus: [
			{
				name: "Data",
				items: [
					{ name: "Community Well-Being Dashboards" },
					{ name: "Indicators by Location Level" },
					{ name: "Demographics Dashboard" },
					{ name: "Environmental Health Maps" },
					{ name: "SocioNeeds Index Suite" },
					{ name: "Healthy People 2030 Progress Tracker" },
					{ name: "Add Your Data" },
				],
			},
			{
				name: "Data Spotlights",
				tag: "Restored",
				items: [
					{ name: "Economic Outlook" },
					{ name: "Environmental Conservation" },
					{ name: "Housing" },
					{ name: "Mental Health" },
					{ name: "Transportation" },
					{ name: "Women's Wellbeing" },
					{ name: "Past Data Spotlights" },
				],
			},
			{
				name: "Local Priorities",
				items: [
					{ name: "Community Health Assessment" },
					{ name: "Community Health Improvement Plan" },
					{ name: "County Strategic Plan" },
					{ name: "Cradle to Career (C2C)" },
					{ name: "Oral Health Access" },
					{ name: "SafeRx" },
					{ name: "Safety Net Clinic Coalition" },
					{ name: "Thrive by Five" },
					{ name: "Tri-County Opioid Dashboard" },
				],
			},
			{
				name: "Resources",
				items: [
					{ name: "Resource Library" },
					{ name: "Community Resource Map" },
					{ name: "Promising Practices" },
					{ name: "Funding Opportunities" },
					{ name: "Tutorials, Trainings, Workshops" },
				],
			},
			{
				name: "About",
				items: [
					{ name: "Mission, Vision, Values" },
					{ name: "Newsletter" },
					{ name: "Frequently Asked Questions" },
					{ name: "Our Partners" },
					{ name: "Contact Us" },
				],
			},
		],
	},
];

// The one search the demo supports, as it appears on the live site.
export const search = {
	query: "mental health",
	total: 55,
	results: [
		{ name: "Mental Health Provider Rate" },
		{ name: "Mental Health & Mental Disorders" },
		{ name: "Adults with Likely Serious Psychological Distress", opens: true },
		{ name: "Depression: Medicare Population" },
	],
};

export const indicator = {
	breadcrumb: "Health / Mental Health & Mental Disorders",
	title: "Adults with Likely Serious Psychological Distress",
	place: "County: Santa Cruz",
	value: "19.3%",
	period: "2022–2024",
	compared: [
		{ label: "CA Value", value: "14.6%" },
		{ label: "Prior Value", value: "18.1%" },
	],
};
