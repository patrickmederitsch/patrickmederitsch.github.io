import { profile } from '../site';

interface CVEntry {
	title: string;
	organization?: string;
	period?: string;
	description?: string;
}

interface CV {
	pdf?: string;
	experience: CVEntry[];
	education: CVEntry[];
	research: CVEntry[];
	achievements: CVEntry[];
}

export const cv: CV = {
	experience: [
		{
			title: profile.title,
			organization: profile.institution.name,
			period: 'Present',
		},
	],
	education: [],
	research: [],
	achievements: [],
};
