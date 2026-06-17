import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm'
import { User } from './User'

@Entity({ name: 'watchlist' })
export class Watchlist {
  @PrimaryGeneratedColumn({ name: 'watchlist_id', unsigned: true })
  watchlistId!: number

  @Column({ name: 'tmdb_movie_id', type: 'int', unsigned: true })
  tmdbMovieId!: number

  @Column({ name: 'movie_title', type: 'varchar', length: 255 })
  movieTitle!: string

  @Column({ name: 'poster_path', type: 'varchar', length: 255, nullable: true })
  posterPath?: string | null

  @Column({ name: 'release_year', type: 'varchar', length: 10, nullable: true })
  releaseYear?: string | null

  @CreateDateColumn({ name: 'added_at' })
  addedAt!: Date

  @ManyToOne(() => User, (user) => user.watchlist, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User
}
