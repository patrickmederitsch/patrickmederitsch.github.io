export interface Publication {
	title: string;
	authors: string[];
	year: number;
	venue: string;
	type: string;
	doi: string;
	paperUrl?: string;
	codeUrl?: string;
}

export const publications: Publication[] = [];
