gdjs.w_95cargaCode = {};
gdjs.w_95cargaCode.localVariables = [];
gdjs.w_95cargaCode.idToCallbackMap = new Map();


gdjs.w_95cargaCode.userFunc0xb5a0d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Presentación adaptable compartida por todas las escenas.
(() => {
  if (typeof document === 'undefined') return;
  const game = runtimeScene.getGame();
  if (!game._hhResponsive) {
    const sheet = document.createElement('style');
    sheet.textContent = "\n#hh-compact-controls{position:fixed;left:0;right:0;bottom:0;z-index:9700;box-sizing:border-box;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;padding:8px max(12px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));background:#102839;color:#f8e9c7;font:16px/1.42 monospace}\n#hh-compact-controls .hh-touch-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,136px),1fr));gap:8px}\n#hh-compact-controls button{min-height:44px;border:2px solid #d7ad60;border-radius:5px;background:#193e58;color:#fff3d5;font:700 15px/1.25 monospace;padding:8px;touch-action:manipulation;overflow-wrap:anywhere}\n#hh-compact-controls button:focus-visible{outline:3px solid #fff0b8;outline-offset:1px}\n#hh-compact-controls p{overflow-wrap:anywhere;white-space:pre-line}\n#hh-compact-controls label{display:block;margin:12px 0}\n#hh-compact-controls input[type=range]{display:block;width:100%;min-height:44px}\n.hh-touch-case{margin-top:10px;padding:12px;border:3px solid #b99254;border-radius:6px;background:#eed6a7;color:#42290f;font:16px/1.45 Georgia,serif}\n.hh-touch-case h2{font-size:17px;margin:0}\n.hh-touch-case button{display:block;width:100%;margin:6px 0;text-align:left}\n.hh-compact :is(#hh-help-guide-v1,#hh-triple-expansion,#hh-medical-extension,#hh-progression-root,#hh-save-hud-v1)>:is(button,[data-reaction]),.hh-compact :is(#hh-stats-button,#hh-extra-hud,[data-hh-ranking-menu]){visibility:hidden!important}\n.hh-small [data-hh-pause-settings],.hh-small #hh-interrogatorio-caso-v1,.hh-small #hh-medical-extension>[data-panel]{top:8px!important;left:50%!important;transform:translateX(-50%);width:min(680px,calc(100vw - 16px))!important;height:auto!important;max-height:calc(100dvh - 16px)!important;overflow-y:auto!important;overscroll-behavior:contain}\n.hh-small :is(#hh-extra-panel,#hh-stats-panel,#hh-slot-selection-v2,#hh-cinematic-pixel-v1,[data-hh-recipe]){padding-top:max(8px,env(safe-area-inset-top))!important;padding-bottom:max(8px,env(safe-area-inset-bottom))!important;overflow-y:auto!important}\n.hh-small #hh-slot-selection-v2 [data-slots]{grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))!important}\n.hh-small :is(#hh-extra-panel,#hh-interrogatorio-caso-v1,#hh-medical-extension,#hh-slot-selection-v2,[data-hh-pause-settings],[data-hh-recipe],dialog[aria-label]) button{min-height:40px;touch-action:manipulation;overflow-wrap:anywhere}\n.hh-small dialog[aria-label] input{font-size:16px}\n.hh-small #hh-help-guide-v1{height:100dvh!important}\n.hh-small #hh-jornada-detalles-v3 [data-modal]{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important}\n@media(max-width:500px){.hh-small #hh-cinematic-pixel-v1 .hh-head{flex-wrap:wrap}.hh-small #hh-cinematic-pixel-v1 .hh-scene{height:135px}}\n\n:root{--hh-safe-top:max(8px,env(safe-area-inset-top));--hh-safe-bottom:max(8px,env(safe-area-inset-bottom));--hh-safe-left:max(8px,env(safe-area-inset-left));--hh-safe-right:max(8px,env(safe-area-inset-right))}\n.hh-small :is([data-hh-pause-settings],#hh-interrogatorio-caso-v1,#hh-medical-extension>[data-panel]){left:var(--hh-safe-left)!important;right:var(--hh-safe-right)!important;top:var(--hh-safe-top)!important;transform:none!important;width:auto!important;max-height:calc(100dvh - var(--hh-safe-top) - var(--hh-safe-bottom))!important}\n.hh-small :is(#hh-extra-panel,#hh-stats-panel,#hh-slot-selection-v2,[data-hh-recipe]){padding-left:var(--hh-safe-left)!important;padding-right:var(--hh-safe-right)!important}\n#hh-compact-controls .hh-touch-grid button{min-width:0}\n#hh-compact-controls .hh-touch-case [hidden]{display:none}\n.hh-small dialog[aria-label]{box-sizing:border-box;max-width:calc(100vw - var(--hh-safe-left) - var(--hh-safe-right));max-height:calc(100dvh - var(--hh-safe-top) - var(--hh-safe-bottom));overflow:auto}\n.hh-small :is(#hh-extra-panel,#hh-stats-panel,#hh-slot-selection-v2,[data-hh-recipe]) button{min-height:44px}\n";
    document.head.append(sheet);
    const safeArea = document.createElement('div');
    safeArea.setAttribute('aria-hidden', 'true');
    safeArea.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:var(--hh-safe-top) var(--hh-safe-right) var(--hh-safe-bottom) var(--hh-safe-left)';
    document.body.append(safeArea);
    game._hhResponsive = { scene: null, safeArea };
    gdjs.callbacksRuntimeSceneUnloaded.push(scene => {
      const view = scene.getGame()._hhResponsive;
      if (view?.scene !== scene) return;
      if (view.pressed) scene.getGame().getInputManager().onMouseButtonReleased(0);
      view.dock?.remove();
      view.dock = view.scene = view.pending = null;
      view.pressed = false;
    });
  }
  const view = game._hhResponsive;
  const renderer = game.getRenderer();
  const canvas = renderer.getCanvas?.() || document.querySelector('canvas');
  if (!canvas) return;
  const name = runtimeScene.getName();
  const clinic = (name === 'w_pantalla_juego' || name === 'w_resultados') ? game._clinic : null;
  const pause = clinic && runtimeScene._hospitalPause;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const compact = name !== 'w_Configuracion' && width < 1024 && width / height < 1.25;
  const classList = document.documentElement.classList;
  if (view.scene !== runtimeScene || view.width !== width || view.height !== height) {
    view.scene = runtimeScene;
    view.width = width;
    view.height = height;
    classList.toggle('hh-compact', compact);
    classList.toggle('hh-small', width < 820 || height < 520);
    if (compact) {
      const safe = side => parseFloat(getComputedStyle(view.safeArea).getPropertyValue('padding-' + side)) || 8;
      const left = safe('left'), right = safe('right'), top = safe('top');
      const stageHeight = Math.min(Math.floor(height * 0.57), Math.floor((width - left - right) * 720 / 1280));
      renderer.setMargins(top, right, Math.max(0, height - top - stageHeight), left);
    } else {
      renderer.setMargins(0, 0, 0, 0);
      view.dock?.remove();
      view.dock = null;
    }
  }
  const input = game.getInputManager();
  if (view.pressed) {
    input.onMouseButtonReleased(0);
    view.pressed = false;
  } else if (compact && view.pending) {
    const [x, y] = view.pending;
    input.onMouseEnter();
    input.onMouseMove(x, y);
    input.onMouseButtonPressed(0);
    view.pressed = true;
    view.pending = null;
  }
  if (!compact || name === 'w_seleccion_nivel' || name === 'w_tutorial') {
    view.pending = null;
    return;
  }

  const object = id => runtimeScene.getObjects(id)[0];
  const label = id => object(id)?.getString?.() || '';
  const byId = id => document.getElementById(id);
  const click = (id, selector) => () => {
    const node = byId(id);
    (selector ? node?.querySelector(selector) : node)?.click();
  };
  const tap = (x, y) => () => { view.pending = [x, y]; };
  const selectObject = id => () => {
    const node = object(id);
    if (node?.isVisible()) {
      view.pending = [node.getX() + node.getWidth() / 2, node.getY() + node.getHeight() / 2];
    }
  };
  const mount = (parent, tag, text) => {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    parent.append(element);
    return element;
  };
  let dock = view.dock;
  if (!dock) {
    dock = view.dock = document.createElement('section');
    dock.id = 'hh-compact-controls';
    dock.setAttribute('aria-label', 'Controles del juego');
    document.body.append(dock);
  }
  const top = Math.ceil(canvas.getBoundingClientRect().bottom + 8) + 'px';
  if (dock.style.top !== top) dock.style.top = top;

  const audio = game._medAudio;
  const result = clinic?.resultsPanel;
  const resultVisible = Boolean(clinic?.done && result && result.style.display !== 'none');
  const panelLabels = clinic?.panel && !pause?.active && !clinic.done
    ? ['med_titulo', 'med_caso', 'med_a', 'med_b', 'med_c', 'med_resultado', 'med_progreso'].map(label)
    : [];
  const key = JSON.stringify([
    name, pause?.active, pause?.settings, resultVisible, Boolean(clinic?._hhRxOpen),
    clinic?.panel, clinic?.view, clinic?.index, clinic?.score, clinic?.feedback,
    Boolean(clinic?.scene === runtimeScene), resultVisible ? clinic._hhFinalBreakdown?.points : null,
    Boolean(result?._hhRankingButton), Boolean(result?.querySelector('#hh-jornada-detalles-v3')),
    audio?.animations, runtimeScene._hhEasyCleared, Boolean(result?._hhDifficultyButton), Boolean(clinic?._hhEasyUnlockedNow), runtimeScene._medQuestCredits?.index
  ]);
  const refreshCase = () => {
    dock.querySelectorAll('[data-case-label]').forEach(element => {
      const value = panelLabels[Number(element.dataset.caseLabel)] || '';
      const text = element.tagName === 'BUTTON' ? value.replace(/\s+/g, ' ') : value;
      if (element.textContent !== text) element.textContent = text;
      element.hidden = !text;
    });
  };
  if (dock._hhKey === key) {
    if (clinic?.panel) refreshCase();
    return;
  }
  dock._hhKey = key;
  dock.replaceChildren();
  dock.scrollTop = 0;
  const controls = mount(dock, 'div');
  controls.className = 'hh-touch-grid';
  const button = (title, action, parent = controls) => {
    const control = mount(parent, 'button', title);
    control.type = 'button';
    control.onclick = action;
    return control;
  };
  const paragraph = (text, parent = dock) => { if (text) mount(parent, 'p', text); };

  switch (name) {
    case 'w_Warning':
      button('Continuar', tap(640, 632));
      paragraph(object('lb_descripcion')?.getBBText() || '');
      break;
    case 'w_menu':
      for (const [text, id] of [['Jugar','btn_jugar'], ['Configuración','btn_configuracion'], ['Créditos','btn_creditos'], ['Salir','btn_salir']]) {
        button(text, selectObject(id));
      }
      button('Guía de botones', click('hh-help-guide-v1', ':scope > button'));
      button('Logros y estadísticas', click('hh-stats-button'));
      button('Ranking mundial', () => runtimeScene._hhRankingMenuButton?.click());
      break;
    case 'w_jugar':
      for (const [text, id] of [['Fácil','btn_facil'], ['Medio','btn_Normal'], ['Difícil','btn_Avanzado'], ['Volver','btn_atras']]) {
        const locked = runtimeScene._hhEasyCleared === false && (id === 'btn_Normal' || id === 'btn_Avanzado');
        button(locked ? text + ' (bloqueado)' : text, selectObject(id)).disabled = locked;
      }
      paragraph(label('HH_ayuda_dificultad'));
      break;
    case 'w_creditos':
      button('Volver', selectObject('btn_atras'));
      {
        const book = runtimeScene._medQuestCredits;
        const index = book?.index ?? 0;
        const pages = book?.pages ?? ['lb_sobre_el_juego'];
        if (index > 0) button('Anterior', () => book?.go(-1));
        if (index < pages.length - 1) button('Siguiente', () => book?.go(1));
        mount(dock, 'p', label(pages[index])).style.whiteSpace = 'pre-line';
      }
      break;
    case 'w_resultados':
    case 'w_pantalla_juego': {
      if (!clinic || clinic.scene !== runtimeScene) return;
      if (pause?.active) {
        if (!pause.settings) {
          button('Continuar', tap(640, 290));
          button('Expediente', tap(640, 371));
          button('Configuración', tap(640, 453));
          button('Menú principal', tap(640, 536));
        }
        return;
      }
      if (resultVisible) {
        paragraph('Jornada completada · ' + (clinic._hhFinalBreakdown?.points ?? 0) + ' puntos · ' + (clinic.score || 0) + ' aciertos');
        if (clinic._hhEasyUnlockedNow) paragraph('¡Desbloqueaste Medio y Difícil!');
        if (result._hhDifficultyButton) button('Elegir dificultad', () => result._hhDifficultyButton.click());
        if (result._hhRankingButton) button('Guardar en el ranking', () => result._hhRankingButton.click());
        if (result.querySelector('#hh-jornada-detalles-v3')) button('Desglose clínico', () => result.querySelector('#hh-jornada-detalles-v3 [data-open]')?.click());
        button('Reiniciar', () => result.querySelector('[data-r="retry"]')?.click());
        button('Menú principal', () => result.querySelector('[data-r="menu"]')?.click());
        return;
      }
      if (clinic.done || clinic._hhRxOpen) return;
      if (clinic.panel) {
        button('Cerrar', tap(997, 86));
        if (clinic.view === 'feedback') button('Siguiente paciente', selectObject('NewSprite'));
        const caseContent = mount(dock, 'article');
        caseContent.className = 'hh-touch-case';
        for (const [i, id] of ['med_titulo', 'med_caso', 'med_a', 'med_b', 'med_c', 'med_resultado', 'med_progreso'].entries()) {
          const isAnswer = i >= 2 && i <= 4 && clinic.view === 'diagnosis';
          const element = isAnswer ? button('', selectObject(id), caseContent) : mount(caseContent, i === 0 ? 'h2' : 'p');
          element.dataset.caseLabel = i;
        }
        refreshCase();
        return;
      }
      button('Siguiente paciente', selectObject('NewSprite'));
      button('Expediente', selectObject('NewSprite2'));
      button('Diagnosticar', selectObject('NewSprite3'));
      button('Pausa', () => { runtimeScene._hhTouchPauseRequested = true; });
      button('Herramientas médicas', click('hh-medical-extension', ':scope > [data-open]'));
      button('Casos y desafíos', click('hh-triple-expansion', ':scope > [data-open]'));
      button('Jornada', click('hh-progression-root', ':scope > button'));
      button('Estadísticas', click('hh-extra-hud'));
      button('Guardar partida', click('hh-save-hud-v1', ':scope > button'));
      button('Salir', selectObject('NewSprite4'));
      paragraph(clinic.feedback);
      break;
    }
  }
})();
};
gdjs.w_95cargaCode.userFunc0xd02210 = function GDJSInlineCode(runtimeScene) {
"use strict";
const game = runtimeScene.getGame();
if (typeof document !== 'undefined' && !game._medQuestSettingsPanel) {
  game._medQuestSettingsPanel = (scene, visible, onBack) => {
    let panel = scene._medQuestSettingsPanel;
    if (!visible) {
      if (panel) panel.style.display = 'none';
      return;
    }
    const renderer = game.getRenderer();
    const canvas = renderer.getCanvas?.() || document.querySelector('canvas');
    if (!canvas) return;
    const audio = game._medAudio;
    audio.effectsVolume ??= 60;
    audio.animations ??= true;
    const save = () => {
      const {volume, music, sound, effectsVolume, animations} = audio;
      try { localStorage.setItem('medicina_audio_config', JSON.stringify({volume, music, sound, effectsVolume, animations})); } catch {}
    };
    if (!panel) {
      panel = scene._medQuestSettingsPanel = document.createElement('div');
      panel.dataset.hhPauseSettings = '';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Configuración');
      panel.style.cssText="position:fixed;z-index:2147483647;display:none;background:#efd5ad;color:#382b21;border:6px solid #6f4b30;border-radius:14px;box-sizing:border-box;overflow:auto;padding:18px 22px;font:16px Arial,sans-serif;box-shadow:0 12px 40px #000a;";
      panel.innerHTML='<div style="text-align:center;font-weight:bold;font-size:21px;margin-bottom:20px">⚙ CONFIGURACIÓN</div><label style="display:block;margin:12px 0">Volumen de música <span data-value="music" style="float:right"></span><input data-control="music" type="range" min="0" max="100" style="display:block;width:100%;accent-color:#91c99a;margin-top:9px"></label><label style="display:block;margin:16px 0">Efectos de sonido <span data-value="effects" style="float:right"></span><input data-control="effects" type="range" min="0" max="100" style="display:block;width:100%;accent-color:#91c99a;margin-top:9px"></label><label style="display:block;margin:16px 0"><input data-control="mute" type="checkbox"> Silenciar todo el audio</label><label style="display:block;margin:16px 0"><input data-control="animations" type="checkbox"> Animaciones de botones</label><button type="button" data-control="screen" style="width:100%;background:#fff1d4;color:#382b21;border:2px solid #6f4b30;border-radius:8px;padding:12px;margin:0 0 10px;font-weight:bold;font-size:16px;cursor:pointer"></button><p data-screen-status role="status" style="margin:0 0 8px;font-size:14px" hidden></p><button type="button" data-control="back" style="width:100%;background:#91c99a;border:0;border-radius:8px;padding:14px;font-weight:bold;font-size:16px;cursor:pointer">✓ Guardar y volver</button>';
      for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
        panel.addEventListener(type, event => event.stopPropagation(), {passive:true});
      }
      document.body.appendChild(panel);
      const control = key => panel.querySelector('[data-control="' + key + '"]');
      control('music').oninput = event => {audio.volume = Number(event.target.value); audio.music = audio.volume > 0; save();};
      control('effects').oninput = event => {audio.effectsVolume = Number(event.target.value); audio.sound = audio.effectsVolume > 0; save();};
      control('mute').onchange = event => {audio.music = !event.target.checked; audio.sound = !event.target.checked; save();};
      control('animations').onchange = event => {audio.animations = event.target.checked; save();};
      control('back').textContent = scene.getName() === 'w_Configuracion'
        ? '← Volver al menú principal' : '✓ Guardar y volver';
      control('screen').onclick = async () => {
        const button = control('screen');
        const status = panel.querySelector('[data-screen-status]');
        const native = renderer.getElectronRemote?.();
        button.disabled = true;
        status.hidden = true;
        try {
          if (native) {
            renderer.setFullScreen(!renderer.isFullScreen());
          } else if (document.fullscreenElement) {
            await document.exitFullscreen();
          } else {
            await document.documentElement.requestFullscreen();
          }
        } catch {
          status.hidden = false;
          status.textContent = 'El modo de pantalla no está disponible en esta vista.';
        } finally {
          button.disabled = false;
        }
      };
      control('back').onclick = () => { panel.style.display = 'none'; save(); onBack(); };
    }
    const r = canvas.getBoundingClientRect();
    Object.assign(panel.style, {left:(r.left+r.width*.27)+'px', top:(r.top+r.height*.16)+'px',
      width:(r.width*.46)+'px', height:(r.height*.69)+'px', display:'block'});
    const control = key => panel.querySelector('[data-control="' + key + '"]');
    const full = renderer.getElectronRemote?.() ? renderer.isFullScreen() : Boolean(document.fullscreenElement);
    const screen = control('screen');
    const screenLabel = full ? '🗗 Modo ventana' : '⛶ Pantalla completa';
    if (screen.textContent !== screenLabel) screen.textContent = screenLabel;
    control('music').value = audio.volume;
    control('effects').value = audio.effectsVolume;
    control('mute').checked = !audio.music && !audio.sound;
    control('animations').checked = audio.animations;
    panel.querySelector('[data-value="music"]').textContent = audio.volume + '%';
    panel.querySelector('[data-value="effects"]').textContent = audio.effectsVolume + '%';
  };
  gdjs.callbacksRuntimeSceneUnloaded.push(scene => {
    scene._medQuestSettingsPanel?.remove();
  });
}

};
gdjs.w_95cargaCode.userFunc0xdbeca8 = function GDJSInlineCode(runtimeScene) {
"use strict";
const game=runtimeScene.getGame();
const a=game._medAudio||(game._medAudio={volume:60,music:true,sound:true,track:"",initialized:false,prevMouse:false});
if(!a.initialized){a.initialized=true;try{const v=JSON.parse(localStorage.getItem("medicina_audio_config")||"null");if(v){a.volume=Math.max(0,Math.min(100,Number(v.volume)||0));a.music=v.music!==false;a.sound=v.sound!==false;a.effectsVolume=v.effectsVolume??a.effectsVolume??60;a.animations=v.animations!==false;}}catch(e){}}
const save=()=>{try{localStorage.setItem("medicina_audio_config",JSON.stringify({volume:a.volume,music:a.music,sound:a.sound,effectsVolume:a.effectsVolume,animations:a.animations}));}catch(e){}};
const wanted=["w_carga","w_pantalla_juego","w_resultados"].includes(runtimeScene.getName())?"musica_consultorio.wav":"musica_menu.mp3";
const sound=gdjs.evtTools.sound;
const channel=7;
if(a.track!==wanted){
  sound.stopMusicOnChannel(runtimeScene,channel);
  a.track=wanted;
  sound.playMusicOnChannel(runtimeScene,wanted,channel,true,a.music?a.volume:0,1);
}
sound.setMusicOnChannelVolume(runtimeScene,channel,a.music?a.volume:0);
};
gdjs.w_95cargaCode.userFunc0xf705f0 = function GDJSInlineCode(runtimeScene) {
"use strict";
(function(){
if(typeof document==='undefined')return;
const game=runtimeScene.getGame(), ID='hh-cinematic-pixel-v1';
if(runtimeScene._hhCinematicChecked)return;
runtimeScene._hhCinematicChecked=true;
const old=document.getElementById(ID);if(old)old.remove();
const facts=[
'El corazón de un adulto en reposo suele latir entre 60 y 100 veces por minuto.',
'El cuerpo humano adulto normalmente tiene 206 huesos.',
'Los glóbulos rojos transportan oxígeno gracias a la hemoglobina.',
'Los pulmones intercambian oxígeno y dióxido de carbono en los alvéolos.',
'La piel es el órgano más extenso del cuerpo humano.',
'Lavarse las manos ayuda a prevenir la transmisión de infecciones.',
'La temperatura corporal puede variar según la hora del día y la persona.',
'El cerebro necesita un suministro continuo de oxígeno y glucosa.'
];
const fact=facts[Math.floor(Math.random()*facts.length)];
const root=document.createElement('div');root.id=ID;
root.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#081b2a;color:#ffe6a9;font-family:monospace;display:flex;align-items:center;justify-content:center;overflow:hidden;box-sizing:border-box;image-rendering:pixelated';
const style=document.createElement('style');style.textContent=`
#${ID} *{box-sizing:border-box}#${ID} .hh-wrap{width:min(850px,96vw);max-height:96vh;overflow:hidden;border:5px solid #e0b66c;background:#15384b;box-shadow:inset 0 0 0 4px #346981,0 0 0 7px #061522;padding:clamp(9px,2vw,19px)}
#${ID} .hh-head{display:flex;justify-content:space-between;align-items:center;gap:10px;color:#ffdf9b;font-weight:bold;letter-spacing:1px;font-size:clamp(14px,2.8vw,23px);text-shadow:2px 2px #071624}
#${ID} .hh-scene{height:clamp(170px,36vh,290px);position:relative;margin:12px 0;border:4px solid #6a9bac;overflow:hidden;background:linear-gradient(#2d6175 0 65%,#6b8290 65% 69%,#384d60 69%)}
#${ID} .hh-window{position:absolute;top:10%;left:8%;width:24%;height:37%;border:7px solid #12394d;background:linear-gradient(#80c6c8,#a9d4c5)}
#${ID} .hh-window:after{content:'';position:absolute;left:47%;height:100%;width:6px;background:#12394d}
#${ID} .hh-door{position:absolute;right:7%;top:15%;width:19%;height:51%;border:7px solid #12394d;background:#668b9c}
#${ID} .hh-chair{position:absolute;bottom:18%;left:12%;width:25%;height:15%;background:#d5a45e;border:5px solid #815d43;box-shadow:0 20px #354757}
#${ID} .hh-person{position:absolute;bottom:25%;width:42px;height:75px;animation:hh-breathe 1.1s steps(2,end) infinite}
#${ID} .hh-person:before{content:'';position:absolute;top:0;left:9px;width:25px;height:27px;background:#e9b783;border:4px solid #5d3d39;box-shadow:0 -8px #473536}
#${ID} .hh-person:after{content:'';position:absolute;top:31px;left:3px;width:37px;height:36px;background:var(--scrubs,#6ec6b8);border:4px solid #28515e;box-shadow:0 30px #223a54}
#${ID} .hh-person.a{left:21%;--scrubs:#85b7d1}#${ID} .hh-person.b{left:44%;--scrubs:#d9b36f;animation-delay:.5s}#${ID} .hh-person.a:before{animation:hh-blink 2.1s steps(1,end) infinite}#${ID} .hh-person.b:before{animation:hh-blink 2.7s steps(1,end) infinite .4s}
#${ID} .hh-bed{position:absolute;bottom:19%;left:18%;width:49%;height:17%;background:#e6e2c5;border:5px solid #244f5e;box-shadow:0 14px #254353}
#${ID} .hh-monitor{position:absolute;top:13%;right:13%;width:25%;height:32%;background:#092a32;border:7px solid #e0b66c;display:flex;align-items:center;justify-content:center}
#${ID} .hh-pulse{width:100%;height:70%;overflow:visible}#${ID} .hh-pulse polyline{fill:none;stroke:#64f2b3;stroke-width:4;stroke-dasharray:160;animation:hh-line 1.3s linear infinite}
#${ID} .hh-file{position:absolute;bottom:20%;right:13%;width:19%;height:19%;background:#e4c68d;border:5px solid #896b4e;transform:rotate(-5deg);animation:hh-file 1s steps(2,end) infinite}
#${ID} .hh-caption{position:absolute;bottom:7px;left:8px;right:8px;text-align:center;color:#fff0bf;text-shadow:2px 2px #081c2b;font-weight:bold;font-size:clamp(11px,2vw,16px)}
#${ID} .hh-fact{background:#e4c68d;color:#263d4c;border:4px solid #a77a49;box-shadow:inset 0 0 0 3px #f2dfb1;padding:11px 13px;min-height:65px;font-size:clamp(11px,1.8vw,15px);line-height:1.4}
#${ID} .hh-progress{height:20px;background:#092738;border:3px solid #8bb6bf;margin-top:11px;padding:2px}#${ID} .hh-fill{height:100%;width:0%;background:repeating-linear-gradient(90deg,#6ee0c4 0 17px,#20546c 17px 20px)}
#${ID} .hh-scene{transition:background .35s steps(4,end)}#${ID} .hh-scene[data-stage="1"]{background:linear-gradient(#31586b 0 65%,#6e8792 65% 69%,#354b60 69%)}#${ID} .hh-scene[data-stage="2"]{background:linear-gradient(#28495e 0 65%,#536d7a 65% 69%,#283d53 69%)}
#${ID} .hh-door:after{content:'';position:absolute;inset:0;background:#a2c7c1;transform-origin:right;animation:hh-dooropen 2s steps(5,end) both}
#${ID} .hh-nurse{position:absolute;bottom:22%;left:-55px;width:40px;height:83px;animation:hh-walk 2s steps(10,end) both;z-index:3}#${ID} .hh-nurse:before{content:'';position:absolute;top:0;left:8px;width:24px;height:25px;background:#e2aa7f;border:4px solid #543c3d;box-shadow:0 -8px #273d49}#${ID} .hh-nurse:after{content:'';position:absolute;top:29px;left:3px;width:34px;height:36px;background:#e9e6d7;border:4px solid #53758a;box-shadow:0 25px #2d526d}
#${ID} .hh-lamp{position:absolute;top:0;left:42%;width:15%;height:12%;background:#b9b0a0;border:4px solid #34495b;box-shadow:0 11px 25px #ffe8a05c;animation:hh-lamp 1.2s steps(2,end) infinite}
#${ID} .hh-desk{position:absolute;bottom:17%;left:13%;width:47%;height:18%;background:#bd9569;border:5px solid #644c4c;box-shadow:0 17px #30475a}
#${ID} .hh-computer{position:absolute;bottom:35%;left:28%;width:23%;height:27%;border:6px solid #a3b7b4;background:#092a32;box-shadow:0 8px #445c67;animation:hh-screen 1s steps(2,end) infinite}
#${ID} .hh-computer:after{content:'+';position:absolute;inset:0;text-align:center;color:#6ce9b5;font:bold 32px monospace;line-height:1.3}
#${ID} .hh-scope{position:absolute;bottom:39%;left:16%;font:bold 23px monospace;color:#e7d7ac;transform:rotate(-20deg);animation:hh-scope .8s steps(3,end) infinite}
#${ID} .hh-scene[data-stage="1"] .hh-desk,#${ID} .hh-scene[data-stage="1"] .hh-computer,#${ID} .hh-scene[data-stage="1"] .hh-scope{animation:hh-rise .55s steps(5,end) both}
#${ID} .hh-scene[data-stage="2"] .hh-file{animation:hh-file-reveal .55s steps(6,end) both}
#${ID} .hh-fact{transition:transform .3s steps(5,end)}#${ID} .hh-scene[data-stage="2"]~.hh-fact{transform:translateY(-2px)}
#${ID} .hh-head span:first-child{animation:hh-head-glow 1.5s steps(2,end) infinite}
@keyframes hh-blink{0%,92%,100%{filter:none}94%,97%{filter:brightness(.65)}}@keyframes hh-walk{0%{left:-55px;transform:translateY(0)}45%{transform:translateY(-5px)}100%{left:72%;transform:translateY(0)}}@keyframes hh-dooropen{0%,55%{transform:scaleX(1)}85%,100%{transform:scaleX(.16)}}@keyframes hh-lamp{50%{filter:brightness(1.3)}}@keyframes hh-screen{50%{box-shadow:0 8px #445c67,0 0 15px #4be4b56e}}@keyframes hh-scope{50%{transform:rotate(-12deg)}}@keyframes hh-rise{from{transform:translateY(85px);opacity:0}to{transform:translateY(0);opacity:1}}@keyframes hh-file-reveal{from{transform:translateY(55px) rotate(-15deg);opacity:0}to{transform:translateY(0) rotate(-5deg);opacity:1}}@keyframes hh-head-glow{50%{color:#fff5c5}}
#${ID} .hh-bottom{display:flex;align-items:center;justify-content:space-between;margin-top:8px;gap:8px;font-size:12px;color:#b9dbe2}#${ID} button{background:#d6a55b;border:3px solid #ffe4a1;color:#1b3343;font:bold 12px monospace;padding:7px 12px;cursor:pointer;box-shadow:3px 3px #071b28}
@keyframes hh-breathe{50%{transform:translateY(-3px)}}@keyframes hh-line{to{stroke-dashoffset:-320}}@keyframes hh-file{50%{transform:rotate(0deg)}}
@media(max-height:500px){#${ID} .hh-scene{height:125px;margin:6px 0}#${ID} .hh-fact{min-height:40px;padding:5px}#${ID} .hh-wrap{padding:7px}}
`;
root.appendChild(style);
const wrap=document.createElement('div');wrap.className='hh-wrap';wrap.innerHTML=`<div class="hh-head"><span>✚ MedQuest</span><span>ARCHIVO MÉDICO ▣</span></div><div class="hh-scene"><div class="hh-window"></div><div class="hh-door"></div><div class="hh-chair"></div><div class="hh-person a"></div><div class="hh-person b"></div><div class="hh-nurse"></div><div class="hh-lamp" style="display:none"></div><div class="hh-desk" style="display:none"></div><div class="hh-computer" style="display:none"></div><div class="hh-scope" style="display:none">⌁</div><div class="hh-bed" style="display:none"></div><div class="hh-monitor" style="display:none"><svg class="hh-pulse" viewBox="0 0 150 55"><polyline points="0,30 30,30 40,20 49,44 61,5 72,30 150,30"/></svg></div><div class="hh-file" style="display:none"></div><div class="hh-caption">SALA DE ESPERA · RECIBIENDO PACIENTES</div></div><div class="hh-fact"><b>¿SABÍAS QUE...?</b><div class="hh-fact-text"></div></div><div class="hh-progress"><div class="hh-fill"></div></div><div class="hh-bottom"><span class="hh-status">PREPARANDO CONSULTORIO...</span><span class="hh-pct">0%</span><button type="button">OMITIR ▶</button></div>`;
root.appendChild(wrap);document.body.appendChild(root);
wrap.querySelector('.hh-fact-text').textContent=fact;
const scene=wrap.querySelector('.hh-scene'),caption=wrap.querySelector('.hh-caption'),status=wrap.querySelector('.hh-status'),fill=wrap.querySelector('.hh-fill'),pct=wrap.querySelector('.hh-pct');
let ended=false;const start=performance.now();let raf=0;
const finish=()=>{if(ended)return;ended=true;cancelAnimationFrame(raf);wrap.querySelector('button').disabled=true;runtimeScene._hhLoadingComplete=true;};
wrap.querySelector('button').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();finish()});
const tick=()=>{if(ended||!root.isConnected)return;const t=Math.min(5000,performance.now()-start);const stage=t<2000?0:t<4000?1:2;
if(scene.dataset.stage!==String(stage)){scene.dataset.stage=String(stage);const waiting=stage===0;scene.querySelectorAll('.hh-person,.hh-chair,.hh-window,.hh-door,.hh-nurse').forEach(el=>el.style.display=waiting?'':'none');scene.querySelector('.hh-bed').style.display=waiting?'none':'';scene.querySelectorAll('.hh-lamp,.hh-desk,.hh-computer,.hh-scope').forEach(el=>el.style.display=waiting?'none':'');scene.querySelector('.hh-monitor').style.display=waiting?'none':'flex';scene.querySelector('.hh-file').style.display=waiting?'none':'';caption.textContent=stage===0?'SALA DE ESPERA · RECIBIENDO PACIENTES':stage===1?'CONSULTORIO · PREPARANDO EQUIPO':'EXPEDIENTE · CONSEJO MÉDICO';status.textContent=stage===0?'RECIBIENDO AL SIGUIENTE PACIENTE...':stage===1?'PREPARANDO CONSULTORIO...':'REVISANDO DATOS MÉDICOS...';}
fill.style.width=(t/50).toFixed(1)+'%';pct.textContent=Math.floor(t/50)+'%';if(t>=5000)finish();else raf=requestAnimationFrame(tick);};tick();
})();
};
gdjs.w_95cargaCode.userFunc0xa1cf40 = function GDJSInlineCode(runtimeScene) {
"use strict";
if(runtimeScene._hhLoadingComplete&&!runtimeScene._hhLoadingLeaving){
  runtimeScene._hhLoadingLeaving=true;
  const game = runtimeScene.getGame();
  const isEasy = game.getVariables().get('Dificultad').getAsNumber() === 1;
  const slotIndex = game._hhSlot;
  let showTutorial = false;
  if (isEasy && Number.isInteger(slotIndex) && slotIndex >= 0) {
    const saveKey = 'hospitalH_save_slots_v1';
    try {
      const slots = JSON.parse(localStorage.getItem(saveKey) || '[]');
      const slot = Array.isArray(slots) ? slots[slotIndex] : null;
      if (slot && !slot.tutorialSeen && !slot.clinic) {
        slot.tutorialSeen = true;
        localStorage.setItem(saveKey, JSON.stringify(slots));
        showTutorial = true;
      }
    } catch {}
  }
  gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, showTutorial ? 'w_tutorial' : 'w_pantalla_juego', false);
}
};
gdjs.w_95cargaCode.eventsList0 = function(runtimeScene) {

{


gdjs.w_95cargaCode.userFunc0xb5a0d8(runtimeScene);

}


{


gdjs.w_95cargaCode.userFunc0xd02210(runtimeScene);

}


{


gdjs.w_95cargaCode.userFunc0xdbeca8(runtimeScene);

}


{


gdjs.w_95cargaCode.userFunc0xf705f0(runtimeScene);

}


{


gdjs.w_95cargaCode.userFunc0xa1cf40(runtimeScene);

}


};

gdjs.w_95cargaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();


gdjs.w_95cargaCode.eventsList0(runtimeScene);


return;

}

gdjs['w_95cargaCode'] = gdjs.w_95cargaCode;
