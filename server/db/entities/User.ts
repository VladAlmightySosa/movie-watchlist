import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { Watchlist } from './Watchlist'

@Index('uq_user_github_id', ['githubId'], { unique: true })
@Entity('user', { schema: 'movie_watchlist' })
export class User {
  @PrimaryGeneratedColumn({ type: 'int', name: 'user_id', unsigned: true })
  userId: number

  @Column('varchar', { name: 'github_id', unique: true, length: 255 })
  githubId: string

  @Column('varchar', { name: 'user_name', nullable: true, length: 255 })
  userName: string | null

  @Column('varchar', { name: 'display_name', nullable: true, length: 255 })
  displayName: string | null

  @Column('varchar', { name: 'avatar_url', nullable: true, length: 255 })
  avatarUrl: string | null

  @Column('varchar', { name: 'email', nullable: true, length: 255 })
  email: string | null

  @Column('datetime', { name: 'registered_at', default: () => 'CURRENT_TIMESTAMP' })
  registeredAt: Date

  @Column('datetime', { name: 'last_login_at', nullable: true })
  lastLoginAt: Date | null

  @OneToMany(() => Watchlist, (watchlist) => watchlist.user)
  watchlist!: Watchlist[]
}
