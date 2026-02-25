import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Navbar } from './components/navbar/navbar';
import { MovieDetail } from './components/movie-detail/movie-detail';
import { Movielist } from './components/movielist/movielist';
import { Login } from './components/login/login';
import { Favorites } from './components/favorites/favorites';
import { guardsGuard } from './guards-guard';

export const routes: Routes = [

    { path: '', component: Home, canActivate: [guardsGuard] },
    { path: 'movies', component: Movielist, canActivate: [guardsGuard]},
    { path: 'movies/:id', component: MovieDetail, canActivate: [guardsGuard]},
    {path: 'login', component: Login},
    {path: 'favorites', component: Favorites, canActivate: [guardsGuard]}
];
