import { ChangeDetectionStrategy, Component, computed, inject, OnDestroy, signal, WritableSignal, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeminiService } from './services/gemini.service';
import { GeneratedConcept, CharacterConcept, PlotOutline, VisualStyle, CharacterIntel, VideoShot, AppTab, Preset, ComicBookScript, ComicPage } from './models/marvel-concept.model';
import { marvelHeroes, marvelVillains, marvelThemes } from './data/marvel-data';
import { ALL_PRESETS } from './data/marvel-presets';

declare var jspdf: any;
declare var html2canvas: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
@if (geminiService.initializationError()) {
<div class="h-screen w-full font-mono flex items-center justify-center p-4 bg-black text-red-400">
  <div class="bg-red-900/20 border border-red-500 text-red-300 p-6 max-w-lg text-center shadow-2xl shadow-red-500/20 animate-fade-in">
    <h1 class="text-2xl font-bold text-red-400 mb-4 animate-glitch">[SYSTEM OFFLINE]</h1>
    <p class="text-gray-400">Connection to M.A.V.E.R.I.C.K. core matrix failed.</p>
    <div class="mt-4 text-left bg-gray-900/60 p-3 border border-gray-700">
      <p class="font-semibold text-red-500">ERROR LOG:</p>
      <p class="text-sm font-mono mt-1 text-red-400">> {{ geminiService.initializationError() }}</p>
    </div>
    <p class="mt-4 text-xs text-gray-500">Verify system configuration and reboot.</p>
  </div>
</div>
} @else {
<div class="h-screen w-full font-mono flex flex-col bg-black text-green-400 transition-colors duration-300 relative">
  <div class="p-4 sm:p-6 lg:p-8 flex flex-col flex-grow min-h-0 animate-fade-in relative z-10">
    <!-- Header -->
    <header class="mb-6 flex items-center justify-between border-b-2 border-green-500/30 pb-4">
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold text-green-400 tracking-[0.2em] animate-glitch cursor-pointer">
          M.A.V.E.R.I.C.K.
        </h1>
        <p class="text-sm text-green-700">> Marvel Animated Verse & Entity Resource for Ideation & Creative Kickstart</p>
      </div>
      <button (click)="togglePresetModal()" class="px-4 py-2 border border-green-500 text-green-400 hover:bg-green-500 hover:text-black transition-colors font-bold text-sm tracking-widest flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
        PRESETS_DB
      </button>
    </header>

    <main class="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
      <!-- Left Panel: Controls -->
      <div class="flex flex-col bg-black/50 border border-green-500/50 p-6 overflow-y-auto">
        <div class="flex border-b border-green-500/30 mb-6 flex-wrap">
          <button (click)="setActiveTab(AppTab.Character)" [class]="getTabClasses(AppTab.Character)">CHARACTER</button>
          <button (click)="setActiveTab(AppTab.Plot)" [class]="getTabClasses(AppTab.Plot)">PLOT</button>
          <button (click)="setActiveTab(AppTab.Style)" [class]="getTabClasses(AppTab.Style)">STYLE</button>
          <button (click)="setActiveTab(AppTab.Intel)" [class]="getTabClasses(AppTab.Intel)">INTEL</button>
          <button (click)="setActiveTab(AppTab.ConceptArt)" [class]="getTabClasses(AppTab.ConceptArt)">ART</button>
          <button (click)="setActiveTab(AppTab.ComicStrip)" [class]="getTabClasses(AppTab.ComicStrip)">STRIP</button>
          <button (click)="setActiveTab(AppTab.VideoShot)" [class]="getTabClasses(AppTab.VideoShot)">VIDEO</button>
          <button (click)="setActiveTab(AppTab.FullComic)" [class]="getTabClasses(AppTab.FullComic)">FULL_COMIC</button>
        </div>

        <!-- Generator Forms -->
        <div class="flex-grow">
          @switch (activeTab()) {
          @case (AppTab.Character) {
          <div class="flex flex-col h-full">
            <label for="char-prompt" class="text-green-500 mb-2 font-semibold">> Character_Concept_Prompt</label>
            <textarea id="char-prompt" rows="5" [value]="characterInput()" (input)="updateCharacterInput($event)"
              class="w-full p-3 bg-gray-900/70 border border-green-500 focus:ring-2 focus:ring-green-400 focus:border-green-400 focus:outline-none transition-all duration-200 text-green-300 placeholder-green-700"></textarea>
          </div>
          }
          @case (AppTab.Plot) {
          <div class="space-y-4">
            <div>
              <label for="plot-hero" class="text-green-500 mb-2 font-semibold block">> Main_Character</label>
              <select id="plot-hero" [value]="plotHeroInput()" (change)="updatePlotHeroInput($event)"
                  class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300">
                  <option value="" disabled>Select a Hero...</option>
                  @for(hero of heroes; track hero) { <option [value]="hero">{{ hero }}</option> }
              </select>
            </div>
            <div>
              <label for="plot-villain" class="text-green-500 mb-2 font-semibold block">> Antagonist</label>
               <select id="plot-villain" [value]="plotVillainInput()" (change)="updatePlotVillainInput($event)"
                  class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300">
                  <option value="" disabled>Select a Villain...</option>
                  @for(villain of villains; track villain) { <option [value]="villain">{{ villain }}</option> }
                </select>
            </div>
            <div>
              <label for="plot-theme" class="text-green-500 mb-2 font-semibold block">> Central_Theme</label>
              <select id="plot-theme" [value]="plotThemeInput()" (change)="updatePlotThemeInput($event)"
                  class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300">
                  <option value="" disabled>Select a Theme...</option>
                  @for(theme of themes; track theme) { <option [value]="theme">{{ theme }}</option> }
                </select>
            </div>
          </div>
          }
          @case (AppTab.Style) {
          <div class="flex flex-col h-full">
            <label for="style-prompt" class="text-green-500 mb-2 font-semibold">> Visual_Style_Keywords</label>
            <textarea id="style-prompt" rows="5" [value]="styleInput()" (input)="updateStyleInput($event)"
              class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300 placeholder-green-700"></textarea>
          </div>
          }
          @case (AppTab.Intel) {
          <div class="flex flex-col h-full">
            <label for="intel-prompt" class="text-green-500 mb-2 font-semibold">> Character_Name</label>
            <input id="intel-prompt" type="text" [value]="intelInput()" (input)="updateIntelInput($event)"
              class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300 placeholder-green-700" />
          </div>
          }
          @case (AppTab.ConceptArt) {
          <div class="flex flex-col h-full">
            <label for="art-prompt" class="text-green-500 mb-2 font-semibold">> Concept_Art_Prompt</label>
            <textarea id="art-prompt" rows="5" [value]="conceptArtInput()" (input)="updateConceptArtInput($event)"
              class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300 placeholder-green-700"></textarea>
          </div>
          }
          @case (AppTab.ComicStrip) {
          <div class="space-y-4">
            <div>
              <label for="comic-prompt" class="text-green-500 mb-2 font-semibold block">> Story_Prompt</label>
              <textarea id="comic-prompt" rows="5" [value]="comicStripInput()" (input)="updateComicStripInput($event)"
                class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300 placeholder-green-700"></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label for="comic-panels" class="text-green-500 mb-2 font-semibold block">> Number_of_Panels</label>
                <select id="comic-panels" [value]="comicStripPanels()" (change)="updateComicStripPanels($event)"
                    class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300">
                    @for(panelCount of panelOptions; track panelCount) { <option [value]="panelCount">{{ panelCount }} Panels</option> }
                </select>
              </div>
              <div>
                <label for="comic-style" class="text-green-500 mb-2 font-semibold block">> Art_Style</label>
                 <select id="comic-style" [value]="comicStripStyle()" (change)="updateComicStripStyle($event)"
                    class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300">
                    @for(style of comicStripStyles; track style) { <option [value]="style">{{ style }}</option> }
                  </select>
              </div>
            </div>
          </div>
          }
           @case (AppTab.VideoShot) {
            <div class="flex flex-col h-full">
              <div class="mb-4">
                <label for="video-format" class="text-green-500 mb-2 font-semibold block">> Output_Format</label>
                <select id="video-format" [value]="videoFormat()" (change)="updateVideoFormat($event)"
                    class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300">
                    @for(format of videoFormats; track format.value) { <option [value]="format.value">{{ format.label }}</option> }
                </select>
              </div>
              <label for="video-prompt" class="text-green-500 mb-2 font-semibold">> Video_Shot_Prompt</label>
              <textarea id="video-prompt" rows="5" [value]="videoShotInput()" (input)="updateVideoShotInput($event)"
                class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300 placeholder-green-700"></textarea>
            </div>
          }
          @case (AppTab.FullComic) {
            <div class="flex flex-col h-full">
              <div class="bg-green-900/20 border border-green-500 p-3 mb-4 text-xs text-green-300">
                <p>> <strong>MODE: FULL_ISSUE_GENERATION</strong></p>
                <p>> This process will generate a Cover, Index, 3 Story Pages, and a Back Cover.</p>
                <p>> Status: {{ comicState() }}</p>
              </div>
              <label for="comic-book-prompt" class="text-green-500 mb-2 font-semibold">> Comic_Story_Concept</label>
              <textarea id="comic-book-prompt" rows="5" [value]="fullComicInput()" (input)="updateFullComicInput($event)"
                [disabled]="comicState() !== 'input'"
                class="w-full p-3 bg-gray-900/70 border border-green-500 text-green-300 placeholder-green-700 disabled:opacity-50"></textarea>
              
              @if (comicState() === 'review') {
                <div class="mt-4 p-4 border border-green-500/50 bg-black/40">
                  <p class="text-green-400 font-bold mb-2">> SCRIPT_GENERATED</p>
                  <p class="text-sm text-green-600 mb-4">Review the script in the output panel. If satisfactory, proceed to asset generation.</p>
                  <button (click)="startComicImageGeneration()" class="w-full py-2 bg-green-500 text-black font-bold hover:bg-green-400">
                    INITIALIZE VISUALIZERS (BATCH PROCESS)
                  </button>
                </div>
              }
              
              @if (comicState() === 'generating_images') {
                <div class="mt-4">
                  <div class="w-full bg-gray-800 rounded-full h-2.5 dark:bg-gray-700">
                    <div class="bg-green-500 h-2.5 rounded-full transition-all duration-300" [style.width]="comicProgress() + '%'"></div>
                  </div>
                  <p class="text-xs text-center mt-2 text-green-500">{{ comicProgress() }}% COMPLETE</p>
                </div>
              }
            </div>
          }
          }
        </div>

        <!-- Generate Button -->
        <div class="mt-6 flex flex-col gap-3">
          @if (activeTab() !== AppTab.FullComic || comicState() === 'input') {
            <button (click)="generate()" [disabled]="isLoading() || isFormInvalid()" class="w-full py-3 px-6 text-lg font-bold transition-all duration-300 flex items-center justify-center
            bg-green-400 hover:bg-green-300 text-black
            disabled:bg-gray-800 disabled:text-green-900 disabled:cursor-not-allowed border border-green-400 disabled:border-gray-700">
              @if(isLoading()) {
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              GENERATING...
              } @else {
              <span class="tracking-widest">GENERATE_BLUEPRINT</span>
              }
            </button>
          }
          
          <button (click)="openSavePresetModal()" class="w-full py-2 px-6 text-sm font-semibold transition-all duration-300 flex items-center justify-center
          bg-transparent text-green-500 border border-green-500/50 hover:bg-green-500/20 hover:border-green-400">
            SAVE AS PRESET
          </button>
        </div>

      </div>

      <!-- Right Panel: Output -->
      <div class="bg-black/50 border border-green-500/50 p-6 overflow-y-auto relative">
        <h2 class="text-xl font-bold text-green-400 border-b border-green-500/50 pb-3 mb-4 tracking-widest">OUTPUT_STREAM</h2>

        @if (isLoading() && activeTab() !== AppTab.FullComic) {
        <div class="flex items-center justify-center h-full">
          <div class="text-center text-green-500">
            <svg class="animate-spin mx-auto h-12 w-12 text-green-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p class="mt-4 text-lg tracking-widest">{{ loadingMessage() || 'Contacting the Multiverse...' }}</p>
          </div>
        </div>
        } @else if (error()) {
        <div class="flex items-center justify-center h-full">
          <div class="bg-red-900/20 border border-red-500 text-red-300 p-4">
            <h3 class="font-bold text-red-400">[ERROR_DETECTED]</h3>
            <p>> {{ error() }}</p>
          </div>
        </div>
        } @else if (!generatedContent() && !generatedImageUrls() && !generatedVideoUrl() && !generatedComicScript()) {
        <div class="flex items-center justify-center h-full">
          <div class="text-center text-green-600 animate-fade-in">
            <p class="text-4xl font-black tracking-widest text-green-400 border-r-4 border-green-400 pr-1 animate-blink-caret">_</p>
            <p class="mt-4 text-lg font-semibold tracking-widest text-green-400">AWAITING_DIRECTIVE</p>
            <p class="text-sm text-green-700">> M.A.V.E.R.I.C.K. system online.</p>
          </div>
        </div>
        } @else {
          <!-- Standard Outputs (Character, Plot, etc) -->
          @let content = generatedContent();
          @let images = generatedImageUrls();
          @let videoUrl = generatedVideoUrl();

          @if (isCharacter(content)) {
            <div class="animate-fade-in">
              <h3 class="text-2xl font-bold text-white mb-6">> {{ content.name }}</h3>
              <div class="space-y-4">
                <div class="bg-gray-900/50 p-4 border border-green-600/50"><p class="text-green-300">{{ content.backstory }}</p></div>
                <button (click)="generateArtFromDescription()" class="mt-4 px-4 py-2 border border-teal-400 text-teal-300 hover:bg-teal-400 hover:text-black">Visualize_Concept_Art</button>
              </div>
            </div>
          } @else if (isPlot(content)) {
             <div class="animate-fade-in text-green-300 space-y-4">
                @for(outline of content.outlines; track $index) {
                   <div class="border border-green-600/50 p-4">
                      <h4 class="font-bold text-green-400">{{outline.title}}</h4>
                      <ul class="list-disc list-inside mt-2">@for(p of outline.plotPoints; track p){<li>{{p}}</li>}</ul>
                   </div>
                }
             </div>
          } @else if (isStyle(content)) {
             <div class="animate-fade-in space-y-4">
                @for(s of content.styles; track $index) {
                  <div class="border border-green-600/50 p-4 bg-gray-900/50">
                    <h4 class="text-green-400 font-bold">{{s.styleName}}</h4>
                    <p class="text-sm text-green-300 mt-2">{{s.aesthetic}}</p>
                  </div>
                }
             </div>
          } @else if (isIntel(content)) {
             <div class="animate-fade-in text-green-300">
                <h3 class="text-xl font-bold mb-4">{{content.characterName}}</h3>
                <p><strong>Aliases:</strong> {{content.aliases.join(', ')}}</p>
                <p><strong>Base:</strong> {{content.baseOfOperations}}</p>
             </div>
          } @else if (images && images.length > 0) {
            <div class="grid grid-cols-1 gap-4">
               @for(img of images; track $index) {
                 <img [src]="img" class="border border-green-500 w-full">
                 <button (click)="saveComicPanel(img, $index)" class="text-xs text-green-400 border border-green-500 p-1 mt-1 hover:bg-green-500 hover:text-black">SAVE_IMG</button>
               }
            </div>
          } @else if (isVideo(content) && videoUrl) {
            <video [src]="videoUrl" controls autoplay loop class="w-full border border-green-500"></video>
            <button (click)="saveVideoShot(videoUrl)" class="mt-4 px-4 py-2 border border-green-400 text-green-300 hover:bg-green-400 hover:text-black">SAVE_VIDEO</button>
          }

          <!-- Full Comic Output -->
          @if (generatedComicScript()) {
            @let script = generatedComicScript()!;
            
            <div class="flex flex-col h-full">
              <!-- Actions Toolbar -->
              <div class="flex justify-between items-center mb-4 bg-gray-900 p-2 border border-green-600">
                <span class="text-xs font-bold text-green-400">PROJECT: {{script.title | uppercase}}</span>
                @if (comicState() === 'complete') {
                  <button (click)="downloadComicPdf()" class="px-3 py-1 bg-green-500 text-black text-xs font-bold hover:bg-white">DOWNLOAD PDF</button>
                }
              </div>

              <!-- Script View (Review Mode) -->
              @if (comicState() === 'review') {
                <div class="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
                  <div class="p-4 border border-green-500/30 bg-black/40">
                    <h3 class="text-lg font-bold text-green-400">COVER REQUEST</h3>
                    <p class="text-sm text-green-300">{{ script.coverPrompt }}</p>
                  </div>
                  @for (page of script.pages; track page.pageNumber) {
                    <div class="p-4 border border-green-500/30 bg-black/40">
                      <h3 class="text-lg font-bold text-green-400">PAGE {{ page.pageNumber }}: {{ page.title }}</h3>
                      @for (panel of page.panels; track panel.panelNumber) {
                        <div class="mt-2 pl-4 border-l-2 border-green-500/20">
                          <p class="text-xs text-green-500">PANEL {{ panel.panelNumber }}</p>
                          <p class="text-sm text-green-300 italic">{{ panel.description }}</p>
                          <p class="text-sm text-white mt-1">"{{ panel.dialogue }}"</p>
                        </div>
                      }
                    </div>
                  }
                </div>
              }

              <!-- Visualizer View (Generating/Complete) -->
              @if (comicState() === 'generating_images' || comicState() === 'complete') {
                <div id="comic-book-container" class="space-y-8 overflow-y-auto pr-2 bg-gray-800/50 p-4">
                  <!-- Cover -->
                  <div class="comic-page shadow-2xl mx-auto flex flex-col relative" [class.blur-sm]="!coverImage()">
                    @if(coverImage()) {
                      <img [src]="coverImage()" class="w-full h-full object-cover">
                      <div class="absolute top-0 left-0 w-full p-8 bg-gradient-to-b from-black/80 to-transparent">
                        <h1 class="text-6xl font-black text-white uppercase tracking-tighter" style="font-family: 'Impact', sans-serif; text-shadow: 4px 4px 0 #000;">MARVEL</h1>
                        <h2 class="text-4xl font-bold text-yellow-400 mt-2 uppercase tracking-wide" style="text-shadow: 2px 2px 0 #000;">{{ script.title }}</h2>
                      </div>
                      <div class="absolute bottom-4 right-4 bg-white px-2 py-1 text-black font-bold text-xs border-2 border-black">ISSUE #1</div>
                    } @else {
                      <div class="flex items-center justify-center h-full text-green-500 animate-pulse">GENERATING COVER...</div>
                    }
                  </div>

                  <!-- Index / Credits Page -->
                  <div class="comic-page shadow-2xl mx-auto bg-white p-10 flex flex-col relative">
                     <div class="border-b-4 border-black pb-4 mb-8">
                        <h2 class="text-4xl font-black uppercase">INDEX</h2>
                     </div>
                     <div class="space-y-6">
                        <div class="flex justify-between border-b border-gray-300 pb-2">
                           <span class="font-bold">COVER</span>
                           <span>00</span>
                        </div>
                        @for(page of script.pages; track page.pageNumber) {
                           <div class="flex justify-between border-b border-gray-300 pb-2">
                             <span class="font-bold uppercase">{{ page.title }}</span>
                             <span>0{{ page.pageNumber }}</span>
                           </div>
                        }
                        <div class="flex justify-between border-b border-gray-300 pb-2">
                           <span class="font-bold">NEXT ISSUE</span>
                           <span>04</span>
                        </div>
                     </div>
                     <div class="mt-auto pt-8 border-t-2 border-black">
                        <p class="text-xs font-bold">GENERATED BY M.A.V.E.R.I.C.K.</p>
                        <p class="text-xs">MARVEL &copy; 2024 (Simulation)</p>
                        <p class="text-xs mt-2">{{ script.synopsis }}</p>
                     </div>
                  </div>

                  <!-- Pages -->
                  @for (page of script.pages; track page.pageNumber) {
                    <div class="comic-page shadow-2xl mx-auto bg-white p-2 relative grid gap-2"
                         [ngClass]="{
                           'grid-cols-2 grid-rows-2': page.layoutType === 'grid-2x2',
                           'grid-cols-1 grid-rows-1': page.layoutType === 'splash',
                           'grid-cols-2 grid-rows-3': page.layoutType === 'grid-3x3' || page.layoutType === 'dynamic'
                         }">
                        @for (panel of page.panels; track panel.panelNumber) {
                           <div class="relative border-2 border-black overflow-hidden bg-gray-100 group">
                              @if(panel.imageUrl) {
                                <img [src]="panel.imageUrl" class="w-full h-full object-cover">
                                @if(panel.dialogue) {
                                  <div class="absolute bottom-4 left-4 max-w-[80%] comic-bubble z-10">
                                    {{ panel.dialogue }}
                                  </div>
                                }
                              } @else {
                                <div class="w-full h-full flex items-center justify-center text-xs text-gray-400 p-2 text-center">
                                  @if(panel.isGenerating) { <span class="animate-pulse">DRAWING...</span> } 
                                  @else { WAITING }
                                </div>
                              }
                           </div>
                        }
                         <!-- Page Number -->
                         <div class="absolute bottom-1 right-2 text-xs font-bold bg-white px-1 border border-black">{{ page.pageNumber }}</div>
                    </div>
                  }

                   <!-- Back Cover -->
                  <div class="comic-page shadow-2xl mx-auto flex flex-col relative" [class.blur-sm]="!backCoverImage()">
                    @if(backCoverImage()) {
                      <img [src]="backCoverImage()" class="w-full h-full object-cover grayscale">
                      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-4 border-red-600 p-8 rotate-12 bg-black/80">
                         <h2 class="text-4xl font-black text-red-600 uppercase">NEXT ISSUE</h2>
                         <p class="text-white text-center mt-2">COMING SOON</p>
                      </div>
                      <div class="absolute bottom-10 w-full text-center">
                         <div class="inline-block bg-white px-4 py-2 border-2 border-black">
                            <div class="h-8 bg-black w-32 flex items-center justify-center text-white text-[10px] tracking-widest">BARCODE_SIM</div>
                         </div>
                      </div>
                    } @else {
                       <div class="flex items-center justify-center h-full text-green-500 animate-pulse">GENERATING BACK COVER...</div>
                    }
                  </div>
                </div>
              }
            </div>
          }
        }
      </div>
    </main>

    <!-- Preset Modal -->
    @if (showPresetModal()) {
    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" (click)="togglePresetModal()">
      <div class="bg-gray-900 border border-green-500 w-full max-w-2xl h-[80vh] flex flex-col shadow-2xl shadow-green-900/50" (click)="$event.stopPropagation()">
        <!-- Modal Header -->
        <div class="p-4 border-b border-green-500/50 flex justify-between items-center bg-black/50">
          <h2 class="text-xl font-bold text-green-400 tracking-widest">PRESET_DATABASE // {{ activeTab().toUpperCase().replace('-', '_') }}</h2>
          <button (click)="togglePresetModal()" class="text-green-500 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Preset List -->
        <div class="flex-grow overflow-y-auto p-4 custom-scrollbar">
          @if (filteredPresets().length === 0) {
            <div class="text-center py-10 text-gray-500">
              <p>> No records found in current sector.</p>
            </div>
          } @else {
            <div class="grid gap-3">
              @for (preset of filteredPresets(); track preset.id) {
                <div class="group border border-green-500/30 p-3 hover:bg-green-500/10 transition-colors cursor-pointer flex justify-between items-center" 
                     (click)="loadPreset(preset)">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-green-400">{{ preset.name }}</span>
                      @if (!preset.isSystem) {
                        <span class="text-[10px] bg-green-900 text-green-300 px-1 border border-green-700">USER</span>
                      }
                    </div>
                    <div class="text-xs text-gray-500 mt-1 truncate max-w-md font-mono">
                      {{ getPresetPreview(preset) }}
                    </div>
                  </div>
                  @if (!preset.isSystem) {
                    <button (click)="$event.stopPropagation(); deletePreset(preset.id)" 
                            class="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-900/30 rounded">
                      TRASH
                    </button>
                  }
                </div>
              }
            </div>
          }
        </div>

        <!-- Modal Footer -->
        <div class="p-4 border-t border-green-500/50 bg-black/50 text-xs text-gray-500 flex justify-between">
          <span>> SELECT RECORD TO LOAD</span>
          <span>Records: {{ filteredPresets().length }}</span>
        </div>
      </div>
    </div>
    }

    <!-- Save Preset Name Modal -->
    @if (showSaveModal()) {
    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-gray-900 border border-green-500 w-full max-w-md p-6 shadow-2xl">
        <h3 class="text-xl font-bold text-green-400 mb-4">> NEW_PRESET_ENTRY</h3>
        <input #presetNameInput type="text" placeholder="Enter preset name..." 
               class="w-full p-3 bg-black border border-green-500 text-green-300 focus:outline-none focus:ring-1 focus:ring-green-400 mb-6"
               (keyup.enter)="saveCurrentAsPreset(presetNameInput.value)">
        
        <div class="flex justify-end gap-3">
          <button (click)="showSaveModal.set(false)" class="px-4 py-2 border border-green-500/50 text-green-500 hover:text-white text-sm">CANCEL</button>
          <button (click)="saveCurrentAsPreset(presetNameInput.value)" class="px-4 py-2 bg-green-500 text-black font-bold text-sm hover:bg-green-400">SAVE RECORD</button>
        </div>
      </div>
    </div>
    }

  </div>
</div>
}
`
})
export class AppComponent implements OnDestroy, OnInit {
  geminiService = inject(GeminiService);

  // State
  activeTab = signal<AppTab>(AppTab.Character);
  isLoading = signal(false);
  error = signal<string | null>(null);
  loadingMessage = signal('');
  
  // Preset State
  showPresetModal = signal(false);
  showSaveModal = signal(false);
  userPresets = signal<Preset[]>([]);
  systemPresets = signal<Preset[]>(ALL_PRESETS);

  // Expose for template
  AppTab = AppTab;

  // Inputs
  characterInput = signal('');
  plotHeroInput = signal('');
  plotVillainInput = signal('');
  plotThemeInput = signal('');
  styleInput = signal('');
  intelInput = signal('');
  conceptArtInput = signal('');
  comicStripInput = signal('');
  comicStripPanels = signal(3);
  comicStripStyle = signal('Classic Kirby');
  videoShotInput = signal('');
  videoFormat = signal('video/mp4');
  
  // Full Comic Inputs
  fullComicInput = signal('');

  // Outputs
  generatedContent = signal<GeneratedConcept | null>(null);
  generatedImageUrls = signal<string[] | null>(null);
  generatedVideoUrl = signal<string | null>(null);

  // Full Comic State
  generatedComicScript = signal<ComicBookScript | null>(null);
  comicState = signal<'input' | 'review' | 'generating_images' | 'complete'>('input');
  coverImage = signal<string | null>(null);
  backCoverImage = signal<string | null>(null);
  comicProgress = signal(0);


  // Constants
  heroes = marvelHeroes;
  villains = marvelVillains;
  themes = marvelThemes;
  panelOptions = [3, 4, 6, 9];
  comicStripStyles = ['Classic Kirby', 'Modern Digital', 'Noir', 'Watercolor', 'Pixel Art'];
  videoFormats = [{ value: 'video/mp4', label: 'MP4' }, { value: 'video/webm', label: 'WEBM' }, { value: 'video/quicktime', label: 'MOV' }];

  ngOnInit() {
    this.loadUserPresets();
  }

  ngOnDestroy() {
    if (this.generatedVideoUrl()) {
      URL.revokeObjectURL(this.generatedVideoUrl()!);
    }
  }

  // --- Preset Logic ---

  filteredPresets = computed(() => {
    const currentTab = this.activeTab();
    const all = [...this.userPresets(), ...this.systemPresets()];
    return all.filter(p => p.tab === currentTab);
  });

  togglePresetModal() {
    this.showPresetModal.update(v => !v);
  }

  openSavePresetModal() {
    if (this.isFormInvalid()) {
      return;
    }
    this.showSaveModal.set(true);
  }

  loadUserPresets() {
    try {
      const saved = localStorage.getItem('marvel_presets');
      if (saved) {
        this.userPresets.set(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to load presets from local storage', e);
    }
  }

  saveUserPresetsToStorage(presets: Preset[]) {
    try {
      localStorage.setItem('marvel_presets', JSON.stringify(presets));
    } catch (e) {
      console.warn('Failed to save presets to local storage', e);
    }
  }

  saveCurrentAsPreset(name: string) {
    if (!name.trim()) return;

    const data: any = {};
    const tab = this.activeTab();

    switch (tab) {
      case AppTab.Character: data.characterInput = this.characterInput(); break;
      case AppTab.Plot: 
        data.plotHeroInput = this.plotHeroInput();
        data.plotVillainInput = this.plotVillainInput();
        data.plotThemeInput = this.plotThemeInput();
        break;
      case AppTab.Style: data.styleInput = this.styleInput(); break;
      case AppTab.Intel: data.intelInput = this.intelInput(); break;
      case AppTab.ConceptArt: data.conceptArtInput = this.conceptArtInput(); break;
      case AppTab.ComicStrip:
        data.comicStripInput = this.comicStripInput();
        data.comicStripPanels = this.comicStripPanels();
        data.comicStripStyle = this.comicStripStyle();
        break;
      case AppTab.VideoShot:
        data.videoShotInput = this.videoShotInput();
        data.videoFormat = this.videoFormat();
        break;
      case AppTab.FullComic:
        data.fullComicInput = this.fullComicInput();
        break;
    }

    const newPreset: Preset = {
      id: `user_${Date.now()}`,
      name: name.trim(),
      tab: tab,
      data: data,
      isSystem: false,
      timestamp: Date.now()
    };

    const updated = [newPreset, ...this.userPresets()];
    this.userPresets.set(updated);
    this.saveUserPresetsToStorage(updated);
    this.showSaveModal.set(false);
  }

  deletePreset(id: string) {
    const updated = this.userPresets().filter(p => p.id !== id);
    this.userPresets.set(updated);
    this.saveUserPresetsToStorage(updated);
  }

  loadPreset(preset: Preset) {
    if (preset.tab !== this.activeTab()) {
      this.setActiveTab(preset.tab);
    }

    const d = preset.data;
    switch (preset.tab) {
      case AppTab.Character: 
        if(d.characterInput) this.characterInput.set(d.characterInput); 
        break;
      case AppTab.Plot:
        if(d.plotHeroInput) this.plotHeroInput.set(d.plotHeroInput);
        if(d.plotVillainInput) this.plotVillainInput.set(d.plotVillainInput);
        if(d.plotThemeInput) this.plotThemeInput.set(d.plotThemeInput);
        break;
      case AppTab.Style:
        if(d.styleInput) this.styleInput.set(d.styleInput);
        break;
      case AppTab.Intel:
        if(d.intelInput) this.intelInput.set(d.intelInput);
        break;
      case AppTab.ConceptArt:
        if(d.conceptArtInput) this.conceptArtInput.set(d.conceptArtInput);
        break;
      case AppTab.ComicStrip:
        if(d.comicStripInput) this.comicStripInput.set(d.comicStripInput);
        if(d.comicStripPanels) this.comicStripPanels.set(d.comicStripPanels);
        if(d.comicStripStyle) this.comicStripStyle.set(d.comicStripStyle);
        break;
      case AppTab.VideoShot:
        if(d.videoShotInput) this.videoShotInput.set(d.videoShotInput);
        if(d.videoFormat) this.videoFormat.set(d.videoFormat);
        break;
      case AppTab.FullComic:
        if(d.fullComicInput) this.fullComicInput.set(d.fullComicInput);
        break;
    }

    this.showPresetModal.set(false);
  }

  getPresetPreview(preset: Preset): string {
    const d = preset.data;
    switch (preset.tab) {
      case AppTab.Character: return d.characterInput;
      case AppTab.Plot: return `${d.plotHeroInput} vs ${d.plotVillainInput} (${d.plotThemeInput})`;
      case AppTab.Style: return d.styleInput;
      case AppTab.Intel: return d.intelInput;
      case AppTab.ConceptArt: return d.conceptArtInput;
      case AppTab.ComicStrip: return d.comicStripInput;
      case AppTab.VideoShot: return d.videoShotInput;
      case AppTab.FullComic: return d.fullComicInput;
      default: return '';
    }
  }

  // --- Main Logic ---

  setActiveTab(tab: AppTab) {
    this.activeTab.set(tab);
    this.error.set(null);
    this.generatedContent.set(null);
    this.generatedImageUrls.set(null);
    // Reset Full Comic State if leaving tab
    if (tab !== AppTab.FullComic) {
      this.comicState.set('input');
      this.generatedComicScript.set(null);
      this.coverImage.set(null);
      this.backCoverImage.set(null);
    }
    if (this.generatedVideoUrl()) {
      URL.revokeObjectURL(this.generatedVideoUrl()!);
      this.generatedVideoUrl.set(null);
    }
  }

  getTabClasses(tab: AppTab): string {
    const base = 'px-4 py-2 mr-2 mb-2 font-mono text-sm border transition-all duration-200';
    if (this.activeTab() === tab) {
      return `${base} bg-green-500 text-black border-green-500 font-bold shadow-[0_0_10px_rgba(34,197,94,0.5)]`;
    }
    return `${base} bg-transparent text-green-500 border-green-500/30 hover:border-green-400 hover:text-green-400`;
  }

  updateCharacterInput(e: Event) { this.characterInput.set((e.target as HTMLTextAreaElement).value); }
  updatePlotHeroInput(e: Event) { this.plotHeroInput.set((e.target as HTMLSelectElement).value); }
  updatePlotVillainInput(e: Event) { this.plotVillainInput.set((e.target as HTMLSelectElement).value); }
  updatePlotThemeInput(e: Event) { this.plotThemeInput.set((e.target as HTMLSelectElement).value); }
  updateStyleInput(e: Event) { this.styleInput.set((e.target as HTMLTextAreaElement).value); }
  updateIntelInput(e: Event) { this.intelInput.set((e.target as HTMLInputElement).value); }
  updateConceptArtInput(e: Event) { this.conceptArtInput.set((e.target as HTMLTextAreaElement).value); }
  updateComicStripInput(e: Event) { this.comicStripInput.set((e.target as HTMLTextAreaElement).value); }
  updateComicStripPanels(e: Event) { this.comicStripPanels.set(Number((e.target as HTMLSelectElement).value)); }
  updateComicStripStyle(e: Event) { this.comicStripStyle.set((e.target as HTMLSelectElement).value); }
  updateVideoShotInput(e: Event) { this.videoShotInput.set((e.target as HTMLTextAreaElement).value); }
  updateVideoFormat(e: Event) { this.videoFormat.set((e.target as HTMLSelectElement).value); }
  updateFullComicInput(e: Event) { this.fullComicInput.set((e.target as HTMLTextAreaElement).value); }

  isFormInvalid(): boolean {
    switch (this.activeTab()) {
      case AppTab.Character: return !this.characterInput();
      case AppTab.Plot: return !this.plotHeroInput() || !this.plotVillainInput() || !this.plotThemeInput();
      case AppTab.Style: return !this.styleInput();
      case AppTab.Intel: return !this.intelInput();
      case AppTab.ConceptArt: return !this.conceptArtInput();
      case AppTab.ComicStrip: return !this.comicStripInput();
      case AppTab.VideoShot: return !this.videoShotInput();
      case AppTab.FullComic: return !this.fullComicInput();
      default: return true;
    }
  }

  async generate() {
    this.isLoading.set(true);
    this.error.set(null);
    this.generatedContent.set(null);
    this.generatedImageUrls.set(null);
    if (this.generatedVideoUrl()) {
      URL.revokeObjectURL(this.generatedVideoUrl()!);
      this.generatedVideoUrl.set(null);
    }

    try {
      switch (this.activeTab()) {
        case AppTab.Character:
          this.loadingMessage.set('Accessing Cerebro for mutant database...');
          const charConcept = await this.geminiService.generateCharacterConcept(this.characterInput());
          this.generatedContent.set({ ...charConcept, type: 'character' });
          break;
        case AppTab.Plot:
          this.loadingMessage.set('Consulting the Watcher for timelines...');
          const plot = await this.geminiService.generatePlotOutline(this.plotHeroInput(), this.plotVillainInput(), this.plotThemeInput());
          this.generatedContent.set({ ...plot, type: 'plot' });
          break;
        case AppTab.Style:
          this.loadingMessage.set('Analyzing visual spectrums...');
          const style = await this.geminiService.generateVisualStyle(this.styleInput());
          this.generatedContent.set({ ...style, type: 'style' });
          break;
        case AppTab.Intel:
          this.loadingMessage.set('Decrypting SHIELD firewall...');
          const intel = await this.geminiService.generateCharacterIntel(this.intelInput());
          this.generatedContent.set({ ...intel, type: 'intel' });
          break;
        case AppTab.ConceptArt:
          this.loadingMessage.set('Painting the multiverse...');
          const images = await this.geminiService.generateConceptArt(this.conceptArtInput());
          this.generatedImageUrls.set(images);
          break;
        case AppTab.ComicStrip:
          this.loadingMessage.set('Inking pages...');
          const panels = await this.geminiService.generateComicStrip(this.comicStripInput(), this.comicStripPanels(), this.comicStripStyle());
          this.generatedImageUrls.set(panels);
          break;
        case AppTab.VideoShot:
          const blob = await this.geminiService.generateVideoShot(this.videoShotInput(), this.videoFormat(), (msg) => this.loadingMessage.set(msg));
          const url = URL.createObjectURL(blob);
          this.generatedVideoUrl.set(url);
          this.generatedContent.set({ type: 'video' });
          break;
        case AppTab.FullComic:
          this.loadingMessage.set('WRITING SCRIPT & LAYOUTS...');
          const script = await this.geminiService.generateComicBookScript(this.fullComicInput());
          this.generatedComicScript.set({ ...script, type: 'full-comic' });
          this.generatedContent.set(null); // Ensure standard content hidden
          this.comicState.set('review');
          break;
      }
    } catch (e: any) {
      this.error.set(e.message || 'An unknown error occurred.');
    } finally {
      this.isLoading.set(false);
    }
  }

  // --- Full Comic Generation Logic ---

  async startComicImageGeneration() {
    const script = this.generatedComicScript();
    if (!script) return;

    this.comicState.set('generating_images');
    this.comicProgress.set(0);
    
    // Count total items: Cover + Back + (All Panels)
    let totalPanels = 0;
    script.pages.forEach(p => totalPanels += p.panels.length);
    const totalItems = 2 + totalPanels;
    let completedItems = 0;

    const updateProgress = () => {
      completedItems++;
      this.comicProgress.set(Math.round((completedItems / totalItems) * 100));
    };

    try {
      // 1. Generate Cover
      this.coverImage.set(await this.geminiService.generateComicPanelImage(script.coverPrompt, true));
      updateProgress();

      // 2. Generate Pages (Sequential to allow for cancellation/error handling per step conceptually)
      // Using a loop to update state properly
      for (const page of script.pages) {
        for (const panel of page.panels) {
          panel.isGenerating = true;
          // Trigger change detection implicitly by updating signal if we were storing deep state in signal
          // Since script is in a signal, we need to mutate safely or rely on ref updates
          
          try {
             // Generate
             const url = await this.geminiService.generateComicPanelImage(panel.description, false);
             panel.imageUrl = url;
          } catch(e) {
             console.error(`Failed to generate panel ${panel.panelNumber}`, e);
             // Use placeholder or retry logic in real app
          } finally {
             panel.isGenerating = false;
             updateProgress();
             // Force signal update to re-render view
             this.generatedComicScript.set({ ...script });
          }
        }
      }

      // 3. Generate Back Cover
      this.backCoverImage.set(await this.geminiService.generateComicPanelImage(script.backCoverPrompt, true));
      updateProgress();

      this.comicState.set('complete');

    } catch (e: any) {
      this.error.set('Image generation interrupted: ' + e.message);
      this.comicState.set('review'); // Go back to review so they can retry
    }
  }

  async downloadComicPdf() {
    if (!jspdf || !html2canvas) {
      alert('PDF libraries not loaded.');
      return;
    }

    const element = document.getElementById('comic-book-container');
    if (!element) return;

    this.loadingMessage.set('Assembling PDF...');
    this.isLoading.set(true);

    try {
      const doc = new jspdf.jsPDF('p', 'mm', 'a4');
      const pages = element.querySelectorAll('.comic-page');

      for (let i = 0; i < pages.length; i++) {
        const pageEl = pages[i] as HTMLElement;
        
        // Use html2canvas to render the DOM element to a canvas
        const canvas = await html2canvas(pageEl, {
          scale: 2, // Higher quality
          useCORS: true, // Important for images
          logging: false
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.8);
        const imgProps = doc.getImageProperties(imgData);
        const pdfWidth = doc.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        if (i > 0) doc.addPage();
        doc.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }

      doc.save(`${this.generatedComicScript()?.title || 'Marvel_Comic'}.pdf`);

    } catch (e: any) {
      console.error(e);
      alert('Failed to generate PDF. See console.');
    } finally {
      this.isLoading.set(false);
      this.loadingMessage.set('');
    }
  }

  async generateArtFromDescription() {
    const content = this.generatedContent();
    if (this.isCharacter(content) && content.visualDescription) {
       this.setActiveTab(AppTab.ConceptArt);
       this.conceptArtInput.set(`Character concept: ${content.name}. ${content.visualDescription}`);
       await this.generate(); 
    }
  }

  // Type guards
  isCharacter(c: GeneratedConcept | null): c is CharacterConcept { return c?.type === 'character'; }
  isPlot(c: GeneratedConcept | null): c is PlotOutline { return c?.type === 'plot'; }
  isStyle(c: GeneratedConcept | null): c is VisualStyle { return c?.type === 'style'; }
  isIntel(c: GeneratedConcept | null): c is CharacterIntel { return c?.type === 'intel'; }
  isVideo(c: GeneratedConcept | null): c is VideoShot { return c?.type === 'video'; }

  // Saving utils
  saveTextOutput() {
    const content = this.generatedContent();
    if (!content) return;
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    this.downloadBlob(blob, 'marvel-blueprint.json');
  }

  saveConceptArt(url: string) {
    this.downloadUrl(url, 'marvel-concept-art.jpg');
  }

  saveComicPanel(url: string, index: number) {
    this.downloadUrl(url, `marvel-comic-panel-${index + 1}.jpg`);
  }

  saveVideoShot(url: string) {
    // Determine extension based on current format
    const format = this.videoFormat();
    let ext = 'mp4';
    if (format.includes('webm')) ext = 'webm';
    else if (format.includes('quicktime') || format.includes('mov')) ext = 'mov';

    const a = document.createElement('a');
    a.href = url;
    a.download = `marvel-cinematic-shot.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  private downloadUrl(url: string, filename: string) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  private downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    this.downloadUrl(url, filename);
    URL.revokeObjectURL(url);
  }
}
