import { IsBoolean, IsInt, IsOptional, IsPositive, IsString, Matches, Min } from "class-validator"

export class CreateTicketDto {
    @IsString({message: "A rendszámnak szövegnek kell lennie"})
    @Matches(/^[A-Z]{2}-[A-Z]{2}-[0-9]{3}$/)
    licensePlate: string

    @IsInt()
    @IsPositive({message: "A sebességnek pozitívnak kell lennie"})
    speed: number

    @IsInt()
    @Min(0)
    fine: number

    @IsOptional()
    @IsBoolean()
    active?: boolean
}
