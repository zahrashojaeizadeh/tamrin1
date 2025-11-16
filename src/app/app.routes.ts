import { Routes } from '@angular/router';

import { NameComponent } from './name/name';
import { ShomareDaneshjooyiComponent } from './shomaredaneshjooyi/shomaredaneshjooyi';
import { AgeComponent } from './age/age';
import { JobComponent } from './job/job';
import { FavoriteSportComponent } from './favorite-sport/favorite-sport';
import { NotFoundComponent } from './not-found/not-found';

export const routes: Routes = [
  { path: 'name', component: NameComponent },
  { path: 'shomaredaneshjooyi', component: ShomareDaneshjooyiComponent },
  { path: 'age', component: AgeComponent },
  { path: 'job', component: JobComponent },
  { path: 'favoriteSport', component: FavoriteSportComponent },
  { path: '', redirectTo: 'name', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent },
];
