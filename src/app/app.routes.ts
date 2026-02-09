import { NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import { PainelPrincipal } from './painel-principal/painel-principal';
import { CadastroProduto } from './cadastro-produto/cadastro-produto';

export const routes: Routes = [
    { path: 'painel-principal', component: PainelPrincipal },
    { path: 'cadastro-produto', component: CadastroProduto },
    { path: 'cadastro-produto/:id', component: CadastroProduto },
    { path: '', redirectTo: 'painel-principal', pathMatch: 'full' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}
