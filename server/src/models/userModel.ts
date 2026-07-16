export interface User {
    "id"?: number,
    "name"?: string,
    "email"?: string,
    "password"?: string,
    "token"?: string,
    "team"?: string | null
}

export interface Player extends User {
    "manager_id"?: number | null
}

export interface Manager extends User {
    "players"?: object | null
}




