import * as bcrypt from 'bcrypt';

export class HashingProvider {
    
    rounds;
    
    constructor(rounds: number) {
        this.rounds = rounds;    
    }

    async hash(value: string) {    
        return await bcrypt.hash(value, this.rounds);
    }

    async matchHash(value: string, hash: string) {
        return await bcrypt.compare(value, hash)
    }
}