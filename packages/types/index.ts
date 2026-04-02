export type Project = {
	id: string
	title: string
	description: string
	image_url: string
	url_github: string,
	url_live: string,
	featured: boolean
}

export type Formation = {
	id: string
	title: string
	instituicon: string,
	year: number,
	certificated_url: string
}

export type Experience = {
	id: string
	role: string
	company: string
	period: string
	description: string
}