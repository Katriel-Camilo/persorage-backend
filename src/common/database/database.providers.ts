import { ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";

export const databaseProviders = [
    TypeOrmModule.forRootAsync({
        name: 'POSTGRES_CONNECTION',
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
            type: 'postgres',
            host: configService.get('POSTGRES_CONNECTION_DB_HOST'),
            port: configService.get('POSTGRES_CONNECTION_DB_PORT'),
            username: configService.get('POSTGRES_CONNECTION_DB_USERNAME'),
            password: configService.get('POSTGRES_CONNECTION_DB_PASSWORD'),
            database: configService.get('POSTGRES_CONNECTION_DB_DATABASE'),
            entities: [__dirname + '/../../postgres/**/*.entity{.js,.ts}'],
            synchronize: true,
        })
    }
)
]

