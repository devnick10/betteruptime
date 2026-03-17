export interface WebsiteTicks {
    id: string;
    status: 'Up' | 'Down';
    response_time_ms: number;
    websiteId: string;
    createdAt: string;
}

export interface Website {
    id: string;
    url: string;
    userId:string;
    websiteTicks: WebsiteTicks[]; 
    createdAt: string;
}

export interface UptimeData {
  date: string;
  uptime: number;
}