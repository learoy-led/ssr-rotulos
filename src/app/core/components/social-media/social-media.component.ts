import { AfterViewInit, Component, effect, Injector, OnInit } from '@angular/core';
import { PlatformService } from '../../services/platform.service';
import { SocialMediaService } from '../../../services/social-media.service';

@Component({
  selector: 'app-social-media',
  imports: [],
  templateUrl: './social-media.component.html',
  styleUrl: './social-media.component.css'
})
export class SocialMediaComponent implements OnInit {
  constructor(private platformService: PlatformService, 
    public socialMediaService: SocialMediaService,
        private injector: Injector,
  ) {
  }

public ngOnInit() {
  this.socialMediaService.getTikTokVideos();
 if (this.platformService.isBrowser()) {
      effect(() => {
        const videos = this.socialMediaService.videos();

        if (videos.length) {
          setTimeout(() => this.loadTikTokScript());
        }
      }, { injector: this.injector });
    }
}


 private loadTikTokScript(): void {
     const script = document.createElement('script');
    script.src = 'https://www.tiktok.com/embed.js';
    script.async = true;
    document.body.appendChild(script);
  }

}
