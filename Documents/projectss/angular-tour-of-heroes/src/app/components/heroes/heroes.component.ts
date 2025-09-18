
import { Component, inject, OnInit } from '@angular/core';
import { NgFor, UpperCasePipe, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Hero } from '../../interface/Hero';
import { HeroService } from '../../services/hero.service';
import { MessageService } from '../../message.service';
import { HeroDetailComponent } from '../hero-detail/hero-detail.component';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-heroes',
  templateUrl: './heroes.component.html',
  styleUrls: ['./heroes.component.css'],
  imports: [NgFor, FormsModule, RouterModule]
})
export class HeroesComponent implements OnInit {
  private heroService = inject(HeroService);
  private messageService = inject(MessageService);

  heroes: Hero[] = [];
  selectedHero?: Hero;

  ngOnInit(): void {
    this.getHeroes();
  }

  onSelect(hero: Hero): void {
    this.selectedHero = hero;
    this.messageService.add(`HeroesComponent: Selected hero id=${hero.id}`);
  }

  getHeroes(): void {
    this.heroService.getHeroes().subscribe(heroes => (this.heroes = heroes));
  }
  add(name: string): void {
  name = name.trim();
  if (!name) return;
  this.heroService.addHero({ name } as Hero).subscribe(hero => {
    this.heroes.push(hero);
  });
}

delete(hero: Hero): void {
  this.heroes = this.heroes.filter(h => h !== hero);
  this.heroService.deleteHero(hero.id).subscribe();
}

}
