
import {
    Column,
    Entity,
    Exclude,
    ManyToOne,
    ManyToMany,
    JoinTable,
    OneToMany,
    PrimaryGeneratedColumn,
} from 'typeorm';


@Entity('user')
export class User{
@PrimaryGeneratedColumn()
id: number;

@Column()
firstName: string;

@Column()
lastName: string;

@Column({ unique: true })
email: string;

@Column()
@Exclude()
password: string;

@Column({ nullable: true, type: 'text'})
twoFASecret: string;


@Column({ nullable: true, type: "text" })
enableTwoFA: boolean





}