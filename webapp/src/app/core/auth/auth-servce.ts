import { inject, Injectable, resource, signal } from "@angular/core"
import { OAuthService } from "angular-oauth2-oidc"
import { Configuration, UserControllerApi } from "../api/generated";
import { User } from "../api/generated/models/User";

@Injectable({
    providedIn:'root'
})
export class AuthService {
    readonly oauthService = inject(OAuthService);
    readonly token = signal<string | null>(this.oauthService.getAccessToken());
    readonly currentUserResource = resource({
        params: () => this.token(),
        loader: async ({ params: token }) => {
            if (!token) return null;
            const api = new UserControllerApi(new Configuration({
                headers: { Authorization: `Bearer ${token}` },
            }));
            return await api.me();
        },
    });

    constructor() {
    this.oauthService.events.subscribe((event) => {
        this.token.set(this.oauthService.getAccessToken());
        if (event.type === 'token_expires') {
            this.currentUserResource.set(null);
        }
        if (event.type === 'silent_refresh_error' || event.type === 'token_error') {
            this.oauthService.initLoginFlow();
        }
    });
}

    async login() {
        if (!this.oauthService.hasValidAccessToken()) {
            await this.oauthService.initLoginFlow();
            this.loadCurrentUser();
        }
    }

    logout(): void {
        this.currentUserResource.set(null);
        this.oauthService.logOut();
    }

    loadCurrentUser(): void {
        this.currentUserResource.reload();
    }


    getAccessToken(): string | null {
        if (this.oauthService.hasValidAccessToken()) {
            this.token.set(this.oauthService.getAccessToken());
            return this.token();
        } else{
            this.token.set(null);
        }
        return null;
    }

    /**
     * this is test code
     */
    test(): void {

        const token = this.getAccessToken();
        
        console.log(this.currentUserResource.value());
        if (token) {
            console.log('access token:', token);
            console.log('id token:', this.oauthService.getIdToken());
            console.log('user info:', this.oauthService.getIdentityClaims());
            
        } else {
            console.log('No valid access token available');
        }
    }
    
}