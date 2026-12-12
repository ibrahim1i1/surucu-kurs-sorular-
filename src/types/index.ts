export interface Question {
    id: number;
    question?: string;
    image?: string;
    video?: string;
    options: string[];
    correctIndex: number;
}

