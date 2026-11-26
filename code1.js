gdjs.w_95menuCode = {};
gdjs.w_95menuCode.localVariables = [];
gdjs.w_95menuCode.idToCallbackMap = new Map();
gdjs.w_95menuCode.GDfondoObjects1= [];
gdjs.w_95menuCode.GDfondoObjects2= [];
gdjs.w_95menuCode.GDbtn_9595jugarObjects1= [];
gdjs.w_95menuCode.GDbtn_9595jugarObjects2= [];
gdjs.w_95menuCode.GDbtn_9595configuracionObjects1= [];
gdjs.w_95menuCode.GDbtn_9595configuracionObjects2= [];
gdjs.w_95menuCode.GDlb_9595logoObjects1= [];
gdjs.w_95menuCode.GDlb_9595logoObjects2= [];
gdjs.w_95menuCode.GDNewSprite4Objects1= [];
gdjs.w_95menuCode.GDNewSprite4Objects2= [];
gdjs.w_95menuCode.GDbtn_9595creditosObjects1= [];
gdjs.w_95menuCode.GDbtn_9595creditosObjects2= [];
gdjs.w_95menuCode.GDbtn_9595salirObjects1= [];
gdjs.w_95menuCode.GDbtn_9595salirObjects2= [];
gdjs.w_95menuCode.GDMedQuestLogoShadowObjects1= [];
gdjs.w_95menuCode.GDMedQuestLogoShadowObjects2= [];


gdjs.w_95menuCode.userFunc0xa65260 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95menuCode.userFunc0xa652f0 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95menuCode.userFunc0xf0d668 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const overlay=document.getElementById('hh-slot-selection-v2');if(overlay)overlay.remove();}
// MedQuest: al volver desde el consultorio, eliminar cualquier interrogatorio suelto.
if(typeof document!=='undefined'){for(const id of ['hh-interrogatorio-caso-v1','hh-interrogatorio-fondo-v2']){const node=document.getElementById(id);if(node)node.remove();}}
};
gdjs.w_95menuCode.userFunc0xdbeca8 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-save-hud-v1');if(e)e.remove();const p=document.getElementById('hh-slot-selection-v2');if(p)p.remove();}
};
gdjs.w_95menuCode.userFunc0x15939d0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-slot-selection-v2');if(e)e.remove()}
};
gdjs.w_95menuCode.userFunc0xeefcf8 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){for(const id of ['hh-save-menu-v1','hh-slot-selection-v2']){const e=document.getElementById(id);if(e)e.remove()}}
};
gdjs.w_95menuCode.userFunc0xa64668 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const x=document.getElementById('hh-save-hud-v1');if(x)x.remove();}
};
gdjs.w_95menuCode.userFunc0xf705f0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){
 const ID='hh-help-guide-v1';
 if(!document.getElementById(ID)){
  const root=document.createElement('div');root.id=ID;
  root.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483000;font-family:monospace;pointer-events:none';
  const b=document.createElement('button');b.textContent='❔ GUÍA DE BOTONES';b.style.cssText='position:absolute;left:50%;bottom:2%;transform:translateX(-50%);pointer-events:auto;background:#075377;color:white;border:3px solid #60d7f6;border-radius:9px;padding:12px 18px;font:bold 16px monospace;cursor:pointer;box-shadow:0 4px 0 #042e45';
  const shade=document.createElement('div');shade.style.cssText='display:none;position:absolute;inset:0;background:rgba(0,12,25,.82);align-items:center;justify-content:center;pointer-events:auto;z-index:2147483001;padding:15px;box-sizing:border-box';
  const panel=document.createElement('div');panel.style.cssText='background:#092b3e;color:#f6f2df;border:4px solid #e4ad4c;border-radius:13px;width:min(650px,calc(100vw - 32px));max-width:650px;height:min(500px,calc(100vh - 32px));max-height:calc(100vh - 32px);overflow-y:auto;overflow-x:hidden;padding:20px;box-sizing:border-box;font:15px/1.6 monospace;box-shadow:0 12px 40px #000';
  const heading=document.createElement('div');heading.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap';
  const h=document.createElement('strong');h.textContent='📖 GUÍA DE BOTONES';h.style.cssText='font-size:21px;color:#72e5ff';
  const close=document.createElement('button');close.textContent='✕ CERRAR';close.style.cssText='background:#d18d33;border:2px solid #fff3c4;border-radius:5px;color:#101d2b;font:bold 13px monospace;padding:7px;cursor:pointer';
  heading.append(h,close);panel.append(heading);
  const groups=[['MENÚ PRINCIPAL',[['Jugar','Abre la selección de dificultad.'],['Configuración','Ajusta el sonido, la música y el volumen.'],['Créditos','Muestra los participantes y recursos del proyecto.'],['Salir','Cierra el juego.']]],['DURANTE LA CONSULTA',[['Siguiente paciente','Avanza a la siguiente consulta.'],['Expedientes','Abre o cierra el expediente del paciente.'],['Diagnosticar','Accede a las opciones de diagnóstico.'],['Casos y desafíos','Muestra desafíos y casos adicionales.'],['Jornada','Consulta el progreso y eventos de la jornada.'],['Herramientas médicas','Accede a las herramientas de atención.'],['Paciente en consulta','Indica el estado del paciente actual.'],['Estadísticas','Consulta puntos y resultados.'],['Salir','Regresa o sale de la consulta según la pantalla.']]]];
  for(const [name,items] of groups){const t=document.createElement('h3');t.textContent=name;t.style.cssText='color:#f8c36a;font-size:16px;margin:18px 0 8px';panel.append(t);for(const [a,d] of items){const p=document.createElement('div');p.style.cssText='padding:5px 0;border-bottom:1px solid #31566b';const strong=document.createElement('strong');strong.textContent=a+' — ';strong.style.color='#8de7ef';p.append(strong,document.createTextNode(d));panel.append(p)}}
  const tip=document.createElement('p');tip.textContent='Consejo: revisa el expediente antes de elegir un diagnóstico. En la consulta normal, menos tiempo permite ganar más puntos; las emergencias tienen temporizador propio.';tip.style.cssText='color:#e8c988;margin-bottom:0';panel.append(tip);shade.append(panel);root.append(b,shade);document.body.append(root);
  const hide=()=>{shade.style.display='none'};b.addEventListener('click',()=>{shade.style.display='flex'});close.addEventListener('click',hide);shade.addEventListener('click',e=>{if(e.target===shade)hide()});
  root._closeGuide=hide;
 }
}
};
gdjs.w_95menuCode.userFunc0xf709d0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const el=document.getElementById('hh-progression-root');if(el)el.remove();}
};
gdjs.w_95menuCode.userFunc0xdf1940 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const t=document.getElementById('hh-progression-toast');if(t)t.remove();const r=document.getElementById('hh-triple-expansion');if(r)r.remove();}
};
gdjs.w_95menuCode.userFunc0xe41fb8 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-triple-expansion');if(e)e.remove();}
};
gdjs.w_95menuCode.userFunc0xa65150 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){for(const id of ['hh-extra-hud','hh-extra-panel','hh-extra-toast']){const el=document.getElementById(id);if(el)el.remove();}}
};
gdjs.w_95menuCode.userFunc0xa438a0 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Efectos de botones: independientes de la musica y sin cambiar escenas.
const audioState=runtimeScene.getGame()._medAudio || {sound:true,volume:60};
// Cursor y clic se leen desde las funciones de eventos de GDevelop.
const down=gdjs.evtTools.input.isMouseButtonPressed(runtimeScene,"Left");
const state=runtimeScene._uiSoundState||(runtimeScene._uiSoundState={down:false});
if(down&&!state.down&&audioState.sound!==false){
 const x=gdjs.evtTools.input.getCursorX(runtimeScene,"",0), y=gdjs.evtTools.input.getCursorY(runtimeScene,"",0);
 const hit=(name)=>runtimeScene.getObjects(name).some(o=>o.isVisible()&&x>=o.getX()&&x<=o.getX()+o.getWidth()&&y>=o.getY()&&y<=o.getY()+o.getHeight());
 const scene=runtimeScene.getName();
 let clip=null;
 if(scene==='w_menu'){
   if(hit('btn_jugar')||hit('btn_configuracion')||hit('btn_creditos'))clip='ui_click.wav';
   else if(hit('btn_salir'))clip='ui_back.wav';
 }else if(scene==='w_jugar'){
   if(hit('btn_atras'))clip='ui_back.wav';
   else if(hit('btn_facil')||hit('btn_Normal')||hit('btn_Avanzado'))clip='ui_confirm.wav';
 }else if(scene==='w_Configuracion'){
   if(hit('btn_atras'))clip='ui_back.wav';
   else if(hit('cbx_sonido')||hit('cbx_musica')||hit('control_volumen_musica'))clip='ui_click.wav';
 }else if(scene==='w_creditos'){
   if(hit('btn_atras'))clip='ui_back.wav';
 }else if(scene==='w_pantalla_juego'){
   if(hit('NewSprite4'))clip='ui_back.wav';
   else if(hit('NewSprite')||hit('NewSprite2')||hit('NewSprite3'))clip='ui_click.wav';
   else if(hit('med_a')||hit('med_b')||hit('med_c'))clip='ui_confirm.wav';
 }
 if(clip){
   const vol=Math.max(0,Math.min(100,Number(audioState.effectsVolume??audioState.volume??60)));
   gdjs.evtTools.sound.playSound(runtimeScene,clip,false,vol,1);
 }
}
state.down=down;
};
gdjs.w_95menuCode.userFunc0xd41510 = function GDJSInlineCode(runtimeScene) {
"use strict";
const game=runtimeScene.getGame();
const a=game._medAudio||(game._medAudio={volume:60,music:true,sound:true,track:"",initialized:false,prevMouse:false});
if(!a.initialized){a.initialized=true;try{const v=JSON.parse(localStorage.getItem("medicina_audio_config")||"null");if(v){a.volume=Math.max(0,Math.min(100,Number(v.volume)||0));a.music=v.music!==false;a.sound=v.sound!==false;a.effectsVolume=v.effectsVolume??a.effectsVolume??60;a.animations=v.animations!==false;}}catch(e){}}
const save=()=>{try{localStorage.setItem("medicina_audio_config",JSON.stringify({volume:a.volume,music:a.music,sound:a.sound,effectsVolume:a.effectsVolume,animations:a.animations}));}catch(e){}};
const wanted=runtimeScene.getName()==="w_pantalla_juego"?"musica_consultorio.wav":"musica_menu.mp3";
const sound=gdjs.evtTools.sound;
const channel=7;
if(a.track!==wanted){
  sound.stopMusicOnChannel(runtimeScene,channel);
  a.track=wanted;
  sound.playMusicOnChannel(runtimeScene,wanted,channel,true,a.music?a.volume:0,1);
}
sound.setMusicOnChannelVolume(runtimeScene,channel,a.music?a.volume:0);
try {
  if (!localStorage.getItem('medQuest_animations_restored_v6')) {
    a.animations = true;
    save();
    localStorage.setItem('medQuest_animations_restored_v6', '1');
  }
} catch {}
};
gdjs.w_95menuCode.userFunc0xaff8d0 = function GDJSInlineCode(runtimeScene) {
// MedQuest: animacion consistente desde la primera visita al menu.
// Un solo controlador por escena. Conserva sprites originales, eventos y navegacion.
(function () {
  const scene=runtimeScene;
  const targets=["btn_jugar", "btn_configuracion", "btn_creditos", "btn_salir"];
  const st=scene._hhButtonsFirstLoadV4||(scene._hhButtonsFirstLoadV4={time:0,buttons:{}});
  const elapsed=gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(scene);
  const dt=Number.isFinite(elapsed)&&elapsed>0?Math.min(0.05,elapsed):1/60;
  st.time+=dt;
  const enabled=(scene.getGame()._medAudio||{}).animations!==false;
  const mx=gdjs.evtTools.input.getCursorX(scene,'',0);
  const my=gdjs.evtTools.input.getCursorY(scene,'',0);
  const down=gdjs.evtTools.input.isMouseButtonPressed(scene,'Left');
  const ease=function(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  for(let i=0;i<targets.length;i++){
    const key=targets[i];
    const obj=scene.getObjects(key)[0];
    if(!obj||!obj.isVisible())continue;
    let b=st.buttons[key];
    if(!b){
      // Guardar geometria ORIGINAL una sola vez, antes de transformar el sprite.
      b=st.buttons[key]={x:obj.getX(),y:obj.getY(),width:obj.getWidth(),height:obj.getHeight(),
        scaleX:obj.getScaleX(),scaleY:obj.getScaleY(),hover:0,factor:0.9};
    }
    const inside=mx>=b.x&&mx<=b.x+b.width&&my>=b.y&&my<=b.y+b.height;
    const active=enabled&&inside;
    b.hover+=(Number(active)-b.hover)*Math.min(1,dt*14);
    // Entrada escalonada, visible incluso en el primer acceso desde Advertencia.
    const entry=enabled?ease((st.time-i*0.07)/0.32):1;
    const pressed=active&&down;
    const resting=enabled?(0.90+0.10*entry):1;
    const hoverGrow=1+0.06*b.hover;
    const pressScale=pressed?0.947:1;
    const target=resting*hoverGrow*pressScale;
    b.factor+=(target-b.factor)*Math.min(1,dt*19);
    const size=b.factor;
    obj.setScaleX(b.scaleX*size);
    obj.setScaleY(b.scaleY*size);
    // Centramos con respecto al rectangulo inicial; no hay deriva acumulada.
    const newWidth=obj.getWidth(),newHeight=obj.getHeight();
    const rise=enabled?(1-entry)*14:0;
    const lift=enabled?3*b.hover:0;
    obj.setPosition(b.x+(b.width-newWidth)/2,
      b.y+(b.height-newHeight)/2+rise-lift+(pressed?2:0));
    // Opacidad inicial menor para que la entrada se note al iniciar el juego.
    const alpha=enabled?Math.round(125+130*entry):255;
    obj.setOpacity(alpha);
  }
})();
};
gdjs.w_95menuCode.mapOfGDgdjs_9546w_959595menuCode_9546GDbtn_95959595jugarObjects1Objects = Hashtable.newFrom({"btn_jugar": gdjs.w_95menuCode.GDbtn_9595jugarObjects1});
gdjs.w_95menuCode.mapOfGDgdjs_9546w_959595menuCode_9546GDbtn_95959595configuracionObjects1Objects = Hashtable.newFrom({"btn_configuracion": gdjs.w_95menuCode.GDbtn_9595configuracionObjects1});
gdjs.w_95menuCode.mapOfGDgdjs_9546w_959595menuCode_9546GDbtn_95959595creditosObjects1Objects = Hashtable.newFrom({"btn_creditos": gdjs.w_95menuCode.GDbtn_9595creditosObjects1});
gdjs.w_95menuCode.mapOfGDgdjs_9546w_959595menuCode_9546GDbtn_95959595salirObjects1Objects = Hashtable.newFrom({"btn_salir": gdjs.w_95menuCode.GDbtn_9595salirObjects1});
gdjs.w_95menuCode.userFunc0xb5a0d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Entrada del logotipo de MedQuest al abrir el menú.
const title = runtimeScene.getObjects("lb_logo")[0];
if (title) {
  const intro = runtimeScene._medQuestTitleIntro ||= {
    x: title.getX(), y: title.getY(),
    width: title.getWidth(), height: title.getHeight(),
    scaleX: title.getScaleX(), scaleY: title.getScaleY(), time: 0
  };
  const elapsed = gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene);
  intro.time += Math.max(0, Math.min(0.05, elapsed));
  const enabled = (runtimeScene.getGame()._medAudio || {}).animations !== false;
  const progress = enabled ? Math.min(1, intro.time / 1.15) : 1;
  const eased = 1 - Math.pow(1 - progress, 3);
  const scale = 0.74 + 0.26 * eased;
  title.setScaleX(intro.scaleX * scale);
  title.setScaleY(intro.scaleY * scale);
  title.setPosition(intro.x + (intro.width - title.getWidth()) / 2,
    intro.y + (intro.height - title.getHeight()) / 2 + 34 * (1 - eased));
  title.setOpacity(Math.round(255 * eased));
  const shadow = runtimeScene.getObjects("MedQuestLogoShadow")[0];
  if (shadow) {
    shadow.setColor("56;144;255");
    shadow.setScaleX(title.getScaleX());
    shadow.setScaleY(title.getScaleY());
    shadow.setPosition(title.getX() + 14, title.getY() + 12);
    shadow.setOpacity(Math.round(0.93 * 255 * eased));
  }
}
};
gdjs.w_95menuCode.userFunc0xe50808 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Únicamente anima el personaje NewSprite4 del menú principal.
const doctor=runtimeScene.getObjects("NewSprite4")[0];
if(doctor){
 const st=runtimeScene._doctorIdle||(runtimeScene._doctorIdle={
   t:0,blinkAt:2.7,blinkUntil:0,hover:0,
   x:doctor.getX(),y:doctor.getY(),sx:doctor.getScaleX(),sy:doctor.getScaleY(),angle:doctor.getAngle()
 });
 const dt=Math.min(0.06,Math.max(0,gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
 st.t+=dt;
 const cx=gdjs.evtTools.input.getCursorX(runtimeScene,"",0);
 const cy=gdjs.evtTools.input.getCursorY(runtimeScene,"",0);
 const inside=cx>=doctor.getX()&&cx<=doctor.getX()+doctor.getWidth()&&cy>=doctor.getY()&&cy<=doctor.getY()+doctor.getHeight();
 st.hover+=(Number(inside)-st.hover)*Math.min(1,dt*6);
 const enabled=(runtimeScene.getGame()._medAudio||{}).animations!==false;
 if(enabled&&st.t>=st.blinkAt){
   st.blinkUntil=st.t+0.15;
   st.blinkAt=st.t+3.1+0.75*Math.sin(st.t*2.17);
 }
 const blinking=enabled&&st.t<st.blinkUntil;
 doctor.setAnimationName(!enabled?"Reposo":blinking?"Parpadeo":st.hover>0.5?"Sonrisa":"Reposo");
 // Idle breathing and subtle clipboard/body sway; intro bounce and cursor response.
 const intro=enabled?Math.exp(-st.t*2.4)*Math.sin(st.t*11)*5:0;
 const breathing=enabled?Math.sin(st.t*2.3)*2.2:0;
 const clipboardSway=enabled?Math.sin(st.t*1.65)*0.65:0;
 const scale=enabled?1+0.007*Math.sin(st.t*2.3)+0.018*st.hover:1;
 doctor.setScaleX(st.sx*scale);
 doctor.setScaleY(st.sy*scale);
 doctor.setPosition(st.x-(doctor.getWidth()*(scale-1))/(2*scale),st.y+breathing+intro-2.5*st.hover);
 doctor.setAngle(st.angle+clipboardSway+1.5*st.hover);
}
};
gdjs.w_95menuCode.userFunc0xcf6ec8 = function GDJSInlineCode(runtimeScene) {
// MedQuest: logros y estadísticas persistentes, sin alterar la lógica original.
const hospitalGame=runtimeScene.getGame();
if(!hospitalGame._hhProgress){
 const initial={patients:0,correct:0,wrong:0,bestStreak:0,streak:0,journals:0,perfectJournals:0,achievements:[]};
 let saved={};try{saved=JSON.parse(localStorage.getItem('hospitalH_progress_v1')||'{}')||{};}catch(e){}
 hospitalGame._hhProgress=Object.assign(initial,saved);
}
const hh=hospitalGame._hhProgress;
const hhDefs=[['primer_paciente','Primer paciente','Atiende a tu primer paciente',()=>hh.patients>=1],['ojo_clinico','Ojo clínico','Consigue 10 diagnósticos correctos',()=>hh.correct>=10],['racha_5','Mente fría','Consigue 5 diagnósticos correctos seguidos',()=>hh.bestStreak>=5],['racha_15','Racha perfecta','Consigue 15 diagnósticos correctos seguidos',()=>hh.bestStreak>=15],['pacientes_25','Vocación médica','Atiende a 25 pacientes',()=>hh.patients>=25],['pacientes_100','Veterano del hospital','Atiende a 100 pacientes',()=>hh.patients>=100],['aciertos_50','Diagnóstico experto','Consigue 50 diagnósticos correctos',()=>hh.correct>=50],['jornada_1','Primera jornada','Termina una jornada',()=>hh.journals>=1],['jornadas_10','Turno incansable','Termina 10 jornadas',()=>hh.journals>=10],['perfecta','Sin margen de error','Termina una jornada sin errores',()=>hh.perfectJournals>=1]];
function hhSave(){try{localStorage.setItem('hospitalH_progress_v1',JSON.stringify(hh));}catch(e){}}
function hhCheck(){for(const [id,, ,fn] of hhDefs){if(fn()&&!hh.achievements.includes(id))hh.achievements.push(id);}hhSave();}
function hhShow(){
 if(typeof document==='undefined')return;
 let p=document.getElementById('hh-stats-panel');if(p){p.remove();return;}
 p=document.createElement('div');p.id='hh-stats-panel';p.style.cssText='position:fixed;inset:0;z-index:2147483645;background:rgba(10,16,22,.84);display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif;color:#f8f1db';
 const inner=document.createElement('div');inner.style.cssText='background:#233947;border:3px solid #c9a568;border-radius:14px;padding:22px;width:min(650px,92vw);max-height:85vh;overflow:auto;box-sizing:border-box';
 const header=document.createElement('div');header.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:12px';
 const title=document.createElement('h2');title.textContent='MedQuest · LOGROS Y ESTADÍSTICAS';title.style.cssText='font-size:19px;margin:0';header.appendChild(title);
 const close=document.createElement('button');close.textContent='✕ Cerrar';close.style.cssText='padding:9px 12px;background:#d5b57c;color:#1c2830;border:0;border-radius:6px;cursor:pointer';close.onclick=()=>p.remove();header.appendChild(close);inner.appendChild(header);
 const stats=document.createElement('p');stats.style.cssText='line-height:1.8';stats.textContent='Pacientes atendidos: '+hh.patients+'  |  Correctos: '+hh.correct+'  |  Errores: '+hh.wrong+'  |  Precisión: '+(hh.patients?Math.round(hh.correct/hh.patients*100):0)+'%  |  Mejor racha: '+hh.bestStreak+'  |  Jornadas: '+hh.journals;inner.appendChild(stats);
 let chapulinUnlocked=false;
 let heartUnlocked=hospitalGame._medQuestHeartMemory===true;
 try{
  const slots=JSON.parse(localStorage.getItem('hospitalH_save_slots_v1')||'[]');
  chapulinUnlocked=Array.isArray(slots)&&slots.some(slot=>slot?.chapulinArchived===true);
 }catch(e){}
 try{heartUnlocked=heartUnlocked||localStorage.getItem('medquest_heart_memory_v1')==='1';}catch(e){}
 const secretAchievements=[chapulinUnlocked&&'Entre amigos hay saltos',heartUnlocked&&'Lo que no pregunté'].filter(Boolean);
 const heading=document.createElement('h3');heading.textContent='Logros ('+(hh.achievements.length+secretAchievements.length)+'/'+(hhDefs.length+secretAchievements.length)+')';inner.appendChild(heading);
 for(const [id,label,desc] of hhDefs){const unlocked=hh.achievements.includes(id);const item=document.createElement('div');item.style.cssText='border-top:1px solid #657782;padding:10px 0;opacity:'+(unlocked?'1':'.6');item.textContent=(unlocked?'🏆 ':'🔒 ')+label+' — '+desc;inner.appendChild(item);}
 for(const name of secretAchievements){
  const secret=document.createElement('div');
  secret.style.cssText='border-top:1px solid #657782;padding:10px 0';
  secret.textContent='🏆 '+name+' — Logro secreto';
  inner.appendChild(secret);
 }
 p.appendChild(inner);p.addEventListener('click',e=>{if(e.target===p)p.remove();});document.body.appendChild(p);
}

if(typeof document!=='undefined'){
 let b=document.getElementById('hh-stats-button');
 if(!b){b=document.createElement('button');b.id='hh-stats-button';b.textContent='🏆 Logros y estadísticas';b.style.cssText='position:fixed;right:18px;top:18px;z-index:2147483640;padding:12px 15px;border:2px solid #b99254;border-radius:8px;background:#253f4d;color:#fff3d5;font-weight:bold;cursor:pointer';b.onclick=hhShow;document.body.appendChild(b);}
}
};
gdjs.w_95menuCode.userFunc0xcf6f58 = function GDJSInlineCode(runtimeScene) {
// Limpieza de paneles exclusivos del consultorio al cambiar de escena.
if (typeof document !== 'undefined') {
  for (const id of ['hh-progression-root','hh-medical-extension']) {
    const node = document.getElementById(id);
    if (node) node.remove();
  }
}

};
gdjs.w_95menuCode.userFunc0xea2a70 = function GDJSInlineCode(runtimeScene) {
// MedQuest - Fondo adaptativo (solo visual; no modifica controles ni camaras).
(function(){
  const scene=runtimeScene;
  const layer=scene.getLayer('');
  if(!layer || typeof layer.getCameraWidth!=='function')return;
  const objs=scene.getObjects("fondo");
  if(!objs || !objs.length)return;
  const obj=objs[0];
  const cw=layer.getCameraWidth(),ch=layer.getCameraHeight();
  const cx=layer.getCameraX(),cy=layer.getCameraY();
  if(!Number.isFinite(cw)||!Number.isFinite(ch)||cw<=0||ch<=0)return;
  const left=cx-cw/2, right=cx+cw/2, top=cy-ch/2, bottom=cy+ch/2;
  const original={x:-41.0,y:-24.0,w:1363.0,h:766.0};
  const targetX=Math.min(original.x,left-2);
  const targetY=Math.min(original.y,top-2);
  const targetR=Math.max(original.x+original.w,right+2);
  const targetB=Math.max(original.y+original.h,bottom+2);
  const key=[targetX,targetY,targetR,targetB].map(v=>Math.round(v*10)/10).join('|');
  if(scene._hhResponsiveBgKey===key)return;
  scene._hhResponsiveBgKey=key;
  obj.setPosition(targetX,targetY);
  obj.setWidth(targetR-targetX);
  obj.setHeight(targetB-targetY);
})();
};
gdjs.w_95menuCode.userFunc0xd6d760 = function GDJSInlineCode(runtimeScene) {
"use strict";
// MedQuest: Salón de la Fama. Se comparte entre Menú y Resultados.
(function () {
  const game = runtimeScene.getGame();
  if (typeof document === 'undefined' || game._hhRanking) return;

  const scoresKey = 'hospitalH_ranking_local_v1';
  const difficulties = ['Fácil', 'Medio', 'Difícil'];
  const sorted = scores => scores.sort((a, b) => b.score - a.score || b.date - a.date);

  function readScores() {
    let value;
    try { value = JSON.parse(localStorage.getItem(scoresKey) || '[]'); }
    catch { return []; }
    if (!Array.isArray(value)) return [];
    return value.filter(row => row && typeof row.name === 'string' &&
      Number.isFinite(row.score) && Number.isFinite(row.date) &&
      Number.isInteger(row.difficulty) && row.difficulty >= 1 && row.difficulty <= 3);
  }

  function button(label, onclick) {
    const element = document.createElement('button');
    element.type = 'button';
    element.textContent = label;
    element.style.cssText = 'cursor:pointer;font:bold 13px "Courier New",monospace;background:#163d52;color:#fff3d5;border:2px solid #b99254;border-radius:6px;padding:9px 12px;';
    element.onclick = onclick;
    return element;
  }

  function boardId() {
    const id = game.getVariables().get('HH_LeaderboardID').getAsString().trim();
    return /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id) ? id : '';
  }

  function open(scene, trigger, result) {
    if (scene._hhRankingDialog) return;
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', result ? 'Guardar en el ranking' : 'Salón de la Fama');
    dialog.style.cssText = 'width:min(590px,88vw);max-height:88vh;box-sizing:border-box;overflow:auto;background:#092b3e;color:#fff3d5;border:4px solid #b99254;border-radius:10px;padding:clamp(12px,3vw,22px);box-shadow:0 0 0 100vmax #061521bd;font:15px/1.4 "Courier New",monospace;';
    scene._hhRankingDialog = dialog;
    const close = () => {
      if (scene._hhRankingDialog !== dialog) return;
      scene._hhRankingDialog = null;
      dialog.remove();
      if (trigger.isConnected) trigger.focus();
    };
    dialog.addEventListener('close', close);
    dialog.addEventListener('keydown', event => event.stopPropagation());
    dialog.addEventListener('keyup', event => event.stopPropagation());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) close();
    });
    function add(tag, label, css = '', parent = dialog) {
      const element = document.createElement(tag);
      element.textContent = label;
      element.style.cssText = css;
      parent.appendChild(element);
      return element;
    }

    const header = add('header', '', 'display:flex;justify-content:space-between;align-items:center;gap:12px;');
    add('h2', result ? 'Guardar en el ranking' : '🏆 SALÓN DE LA FAMA', 'margin:0;color:#ffe19c;font-size:clamp(16px,4vw,23px);', header);
    header.appendChild(button('Cerrar', close));
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    let selected = result?.difficulty || 1;
    const id = boardId();
    const service = gdjs.evtTools.leaderboards;
    const online = id && service && !game.isInGameEdition();
    let send;
    if (result) {
      add('p', difficulties[result.difficulty - 1] + ' · ' + result.score + ' puntos · ' + result.correct + ' aciertos');
      const form = add('form', '', 'display:flex;flex-wrap:wrap;align-items:end;gap:8px;margin:12px 0;');
       add('p', 'Doctor: ' + result.doctorName, 'width:100%;margin:0;', form);
      const save = button(result.savedName ? 'Puntuación guardada' : 'Guardar puntuación');
      save.type = 'submit';
       save.disabled = Boolean(result.savedName);
      form.appendChild(save);
      form.onsubmit = event => {
        event.preventDefault();
        if (result.savedName) return;
         const doctor = result.doctorName;
        const entries = sorted([...readScores(), {name: doctor, score: result.score, difficulty: result.difficulty, date: Date.now()}]);
        const retained = difficulties.flatMap((_, i) => entries.filter(row => row.difficulty === i + 1).slice(0, 20));
        try { localStorage.setItem(scoresKey, JSON.stringify(retained)); }
        catch { status.textContent = 'No se pudo guardar la puntuación en este dispositivo.'; return; }
        result.savedName = doctor;
         save.disabled = true;
        save.textContent = 'Puntuación guardada';
        status.textContent = 'Puntuación guardada en este dispositivo.';
        if (send) send.disabled = false;
        selected = result.difficulty;
        refresh();
      };
      if (online) {
        const showOnlineResult = saved => {
          send.disabled = saved;
          send.textContent = saved ? 'Puntuación enviada' : 'Enviar al mundial';
          status.textContent = saved ? 'Puntuación enviada al ranking mundial.' : 'No se pudo enviar. Puedes intentar de nuevo.';
        };
        send = button('Enviar al mundial', () => {
          if (!result.savedName || result.onlineState === 'pending' || result.onlineState === 'saved') return;
          result.onlineState = 'pending';
          send.disabled = true;
          status.textContent = 'Enviando puntuación al ranking mundial…';
          result.notifyOnline = showOnlineResult;
          const vars = scene.getVariables();
          vars.get('HH_RankingIdEnvio').setString(id);
          vars.get('HH_RankingPuntosEnvio').setNumber(result.score);
          vars.get('HH_RankingDoctorEnvio').setString(result.savedName);
          vars.get('HH_RankingEnviar').setNumber(1);
          scene._hhRankingPending = result;
        });
        send.disabled = !result.savedName || result.onlineState === 'pending' || result.onlineState === 'saved';
        if (result.onlineState === 'pending') {
          status.textContent = 'Enviando puntuación al ranking mundial…';
          result.notifyOnline = showOnlineResult;
        }
        if (result.onlineState === 'saved') send.textContent = 'Puntuación enviada';
        form.appendChild(send);
      }
    }

    const tabs = add('div', '', 'display:flex;flex-wrap:wrap;gap:7px;margin:10px 0;');
    const tabButtons = difficulties.map((label, index) => {
      const tab = button(label, () => { selected = index + 1; refresh(); });
      tabs.appendChild(tab);
      return tab;
    });
    const table = add('table', '', 'width:100%;border-collapse:collapse;text-align:left;');
    const heading = table.createTHead().insertRow();
    ['Puesto', 'Doctor', 'Puntos'].forEach(text => add('th', text, 'padding:5px 8px;border-bottom:2px solid #b99254;', heading).scope = 'col');
    const rows = table.createTBody();
    const empty = add('p', 'Todavía no hay puntuaciones en esta dificultad.');
    function refresh() {
      tabButtons.forEach((tab, i) => {
        tab.setAttribute('aria-pressed', String(selected === i + 1));
        tab.style.background = selected === i + 1 ? '#826231' : '#163d52';
      });
      const top = sorted(readScores().filter(row => row.difficulty === selected)).slice(0, 10);
      rows.replaceChildren();
      top.forEach((entry, i) => {
        const row = rows.insertRow();
        [String(i + 1), entry.name, String(entry.score)].forEach(text =>
          add('td', text, 'padding:4px 8px;border-bottom:1px solid #446078;overflow-wrap:anywhere;', row));
      });
      empty.hidden = top.length > 0;
    }
    if (online) {
      dialog.appendChild(button('Ver clasificación mundial', () => {
        close();
        service.displayLeaderboard(scene, id, true);
      }));
    } else {
      add('p', !id ? 'Clasificación mundial pendiente del ID de GDevelop.' :
        'La clasificación mundial está disponible en el juego publicado.', 'color:#e4c78a;font-size:13px;');
    }
    dialog.appendChild(status);
    refresh();
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  game._hhRanking = {button, open};
  gdjs.callbacksRuntimeSceneUnloaded.push(scene => {
    scene._hhRankingDialog?.remove();
    scene._hhRankingMenuButton?.remove();
    scene._hhRankingDialog = null;
    scene._hhRankingMenuButton = null;
  });
})();
};
gdjs.w_95menuCode.userFunc0xd6d7f0 = function GDJSInlineCode(runtimeScene) {
"use strict";
(function () {
  if (typeof document === 'undefined' || runtimeScene._medQuestHeartCleanup) return;
  const scene = runtimeScene;
  const game = scene.getGame();
  const canvas = game.getRenderer().getCanvas?.() || document.querySelector('canvas');
  if (!canvas) return;
  let clicks = 0;
  let lastClick = 0;
  let dialog;

  function openMemory() {
    const loader = game.getResourceLoader();
    const resource = loader.getResource('victor_recuerdo_fiesta_pixelart.png');
    if (!resource) return;
    dialog = document.createElement('dialog');
    dialog.id = 'medquest-recuerdo-corazon';
    dialog.setAttribute('aria-labelledby', 'medquest-recuerdo-titulo');
    dialog.innerHTML = `<style>
#medquest-recuerdo-corazon{width:min(760px,calc(100vw - 24px));max-height:calc(100dvh - 24px);box-sizing:border-box;overflow:auto;background:#142b36;color:#f8e9c9;border:4px solid #b88d50;padding:clamp(14px,3vw,26px);font:clamp(14px,1.8vw,17px)/1.55 monospace}
#medquest-recuerdo-corazon::backdrop{background:#081119ee}
#medquest-recuerdo-corazon header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}
#medquest-recuerdo-corazon h2{margin:0;color:#ffdb95;line-height:1.2}
#medquest-recuerdo-corazon main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:start;gap:20px;margin-top:14px}
#medquest-recuerdo-corazon p:first-child{margin-top:0}
#medquest-recuerdo-corazon img{width:100%;max-height:58dvh;object-fit:contain;object-position:top;image-rendering:pixelated;display:block}
#medquest-recuerdo-corazon button{min-height:44px;border:2px solid #b88d50;background:#e0b66e;color:#15252d;font:inherit;padding:6px 12px;cursor:pointer}
#medquest-recuerdo-corazon button:focus-visible{outline:3px solid #ffdb95;outline-offset:2px}
#medquest-recuerdo-corazon strong{color:#ffdb95}
@media(max-width:560px){#medquest-recuerdo-corazon main{grid-template-columns:1fr;gap:12px}}
</style>
<header><h2 id="medquest-recuerdo-titulo">La foto que quedó</h2><button type="button" autofocus>Volver al menú</button></header>
<main><img alt="Foto pixelada de Víctor junto a una chica en una fiesta"><div>
<p>Víctor conoció a una chica en una fiesta. Se tomaron una foto entre disfraces y música. Pensó que tendría otro momento para preguntarle su nombre y pedirle su número.</p>
<p>Cuando por fin se animó a buscarla, ella ya se había ido. Desde entonces se arrepiente de haber dejado pasar la oportunidad. Lo único que le queda de aquella noche es esta foto.</p>
<p><strong>Logro secreto: Lo que no pregunté</strong></p>
</div></main>`;
    dialog.querySelector('img').src = loader.getFullUrl(resource.file);
    const current = dialog;
    current.querySelector('button').onclick = () => current.close();
    current.addEventListener('close', () => {
      current.remove();
      if (dialog === current) dialog = undefined;
      clicks = 0;
    });
    document.body.appendChild(current);
    current.showModal();
    game._medQuestHeartMemory = true;
    try { localStorage.setItem('medquest_heart_memory_v1', '1'); } catch {}
  }

  function tapHeart(event) {
    if (event.button !== 0 || dialog || document.getElementById('hh-stats-panel') ||
        document.querySelector('dialog[open]')) { clicks = 0; return; }
    const background = scene.getObjects('fondo')[0];
    const layer = scene.getLayer('');
    if (!background || !layer) return;
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    // The heart is painted onto fondo.png (1672 × 941), so its hit area scales with the sprite.
    const point = (x, y) => layer.convertInverseCoords(
      background.getX() + background.getWidth() * x / 1672,
      background.getY() + background.getHeight() * y / 941, 0, [0,0]
    );
    const [left, top] = point(440, 490);
    const [right, bottom] = point(488, 536);
    const x = (event.clientX - bounds.left) * game.getGameResolutionWidth() / bounds.width;
    const y = (event.clientY - bounds.top) * game.getGameResolutionHeight() / bounds.height;
    if (x < left || x > right || y < top || y > bottom) { clicks = 0; return; }
    const now = Date.now();
    clicks = now - lastClick <= 1800 ? clicks + 1 : 1;
    lastClick = now;
    if (clicks === 30) { clicks = 0; openMemory(); }
  }

  canvas.addEventListener('pointerdown', tapHeart);
  scene._medQuestHeartCleanup = () => {
    canvas.removeEventListener('pointerdown', tapHeart);
    dialog?.remove();
  };
  if (!game._medQuestHeartCleanupRegistered) {
    game._medQuestHeartCleanupRegistered = true;
    gdjs.callbacksRuntimeSceneUnloaded.push(unloaded => unloaded._medQuestHeartCleanup?.());
  }
})();
};
gdjs.w_95menuCode.userFunc0xa76d30 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Acceso al ranking desde el menú principal.
(function () {
  const ranking = runtimeScene.getGame()._hhRanking;
  if (!ranking || runtimeScene._hhRankingMenuButton) return;
  const button = ranking.button('🏆 Ranking mundial', () => ranking.open(runtimeScene, button));
  button.style.cssText += 'position:fixed;right:18px;top:72px;z-index:2147483040;';
  button.dataset.hhRankingMenu = ""; runtimeScene._hhRankingMenuButton = button;
  document.body.appendChild(button);
})();
};
gdjs.w_95menuCode.eventsList0 = function(runtimeScene) {

{


gdjs.w_95menuCode.userFunc0xa65260(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xa652f0(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xf0d668(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xdbeca8(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0x15939d0(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xeefcf8(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xa64668(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xf705f0(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xf709d0(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xdf1940(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xe41fb8(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xa65150(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xa438a0(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xd41510(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xaff8d0(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_jugar"), gdjs.w_95menuCode.GDbtn_9595jugarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.w_95menuCode.mapOfGDgdjs_9546w_959595menuCode_9546GDbtn_95959595jugarObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_partidas", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_configuracion"), gdjs.w_95menuCode.GDbtn_9595configuracionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.w_95menuCode.mapOfGDgdjs_9546w_959595menuCode_9546GDbtn_95959595configuracionObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_Configuracion", false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_Configuracion", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_creditos"), gdjs.w_95menuCode.GDbtn_9595creditosObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.w_95menuCode.mapOfGDgdjs_9546w_959595menuCode_9546GDbtn_95959595creditosObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_creditos", false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_creditos", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_salir"), gdjs.w_95menuCode.GDbtn_9595salirObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.w_95menuCode.mapOfGDgdjs_9546w_959595menuCode_9546GDbtn_95959595salirObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{


gdjs.w_95menuCode.userFunc0xb5a0d8(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xe50808(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xcf6ec8(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xcf6f58(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xea2a70(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xd6d760(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xd6d7f0(runtimeScene);

}


{


gdjs.w_95menuCode.userFunc0xa76d30(runtimeScene);

}


};

gdjs.w_95menuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.w_95menuCode.GDfondoObjects1.length = 0;
gdjs.w_95menuCode.GDfondoObjects2.length = 0;
gdjs.w_95menuCode.GDbtn_9595jugarObjects1.length = 0;
gdjs.w_95menuCode.GDbtn_9595jugarObjects2.length = 0;
gdjs.w_95menuCode.GDbtn_9595configuracionObjects1.length = 0;
gdjs.w_95menuCode.GDbtn_9595configuracionObjects2.length = 0;
gdjs.w_95menuCode.GDlb_9595logoObjects1.length = 0;
gdjs.w_95menuCode.GDlb_9595logoObjects2.length = 0;
gdjs.w_95menuCode.GDNewSprite4Objects1.length = 0;
gdjs.w_95menuCode.GDNewSprite4Objects2.length = 0;
gdjs.w_95menuCode.GDbtn_9595creditosObjects1.length = 0;
gdjs.w_95menuCode.GDbtn_9595creditosObjects2.length = 0;
gdjs.w_95menuCode.GDbtn_9595salirObjects1.length = 0;
gdjs.w_95menuCode.GDbtn_9595salirObjects2.length = 0;
gdjs.w_95menuCode.GDMedQuestLogoShadowObjects1.length = 0;
gdjs.w_95menuCode.GDMedQuestLogoShadowObjects2.length = 0;

gdjs.w_95menuCode.eventsList0(runtimeScene);
gdjs.w_95menuCode.GDfondoObjects1.length = 0;
gdjs.w_95menuCode.GDfondoObjects2.length = 0;
gdjs.w_95menuCode.GDbtn_9595jugarObjects1.length = 0;
gdjs.w_95menuCode.GDbtn_9595jugarObjects2.length = 0;
gdjs.w_95menuCode.GDbtn_9595configuracionObjects1.length = 0;
gdjs.w_95menuCode.GDbtn_9595configuracionObjects2.length = 0;
gdjs.w_95menuCode.GDlb_9595logoObjects1.length = 0;
gdjs.w_95menuCode.GDlb_9595logoObjects2.length = 0;
gdjs.w_95menuCode.GDNewSprite4Objects1.length = 0;
gdjs.w_95menuCode.GDNewSprite4Objects2.length = 0;
gdjs.w_95menuCode.GDbtn_9595creditosObjects1.length = 0;
gdjs.w_95menuCode.GDbtn_9595creditosObjects2.length = 0;
gdjs.w_95menuCode.GDbtn_9595salirObjects1.length = 0;
gdjs.w_95menuCode.GDbtn_9595salirObjects2.length = 0;
gdjs.w_95menuCode.GDMedQuestLogoShadowObjects1.length = 0;
gdjs.w_95menuCode.GDMedQuestLogoShadowObjects2.length = 0;


return;

}

gdjs['w_95menuCode'] = gdjs.w_95menuCode;
