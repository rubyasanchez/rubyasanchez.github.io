// Content for the interactive DataShare homepage in the case study (SiteExplorer).
// Menus are the launched site's real navigation; tags mark what changed after testing.
// Search and data-page values are from screenshots of the live site.

export type Item = { name: string; tag?: string; children?: Item[] };
export type Menu = { name: string; tag?: string; items: Item[] };

export const menus: Menu[] = [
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
