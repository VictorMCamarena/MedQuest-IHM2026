gdjs.w_95partidasCode = {};
gdjs.w_95partidasCode.localVariables = [];
gdjs.w_95partidasCode.idToCallbackMap = new Map();
gdjs.w_95partidasCode.GDNewSpriteObjects1= [];
gdjs.w_95partidasCode.GDlb_9595dificultadObjects1= [];
gdjs.w_95partidasCode.GDbtn_9595atrasObjects1= [];
gdjs.w_95partidasCode.GDbtn_9595facilObjects1= [];
gdjs.w_95partidasCode.GDbtn_9595NormalObjects1= [];
gdjs.w_95partidasCode.GDbtn_9595AvanzadoObjects1= [];
gdjs.w_95partidasCode.GDHH_9595ayuda_9595dificultadObjects1= [];


gdjs.w_95partidasCode.userFunc0x131b7f8 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95partidasCode.userFunc0xdf1940 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95partidasCode.userFunc0xf0d668 = function GDJSInlineCode(runtimeScene) {
"use strict";
(function(){
if(typeof document==='undefined')return;
const game=runtimeScene.getGame(),KEY='hospitalH_save_slots_v1',ID='hh-slot-selection-v2',SLOT_COUNT=6;
if(runtimeScene._hhGoBackToMenu){
  runtimeScene._hhGoBackToMenu=false;
  const overlay=document.getElementById(ID);if(overlay)overlay.remove();
  gdjs.evtTools.runtimeScene.replaceScene(runtimeScene,'w_menu',false);
  return;
}
if(runtimeScene._hhStartLoading||game._hhDifficultyRequest){
  gdjs.evtTools.runtimeScene.replaceScene(runtimeScene,runtimeScene._hhStartLoading?'w_carga':'w_jugar',false);
  return;
}
if(runtimeScene._hhSlotPickerDismissed || document.getElementById(ID))return;
const read=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}};
const write=a=>{try{localStorage.setItem(KEY,JSON.stringify(a));return true}catch(e){return false}};
const saveHud=document.getElementById('hh-save-hud-v1');if(saveHud)saveHud.remove();
const old=document.getElementById('hh-save-menu-v1');if(old)old.remove();
const root=document.createElement('div');root.id=ID;
root.style.cssText='position:fixed;inset:0;z-index:2147483645;background:rgba(5,17,29,.88);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;font-family:monospace;color:#fce6b1;pointer-events:auto';
root.innerHTML=`<section style="width:min(760px,96vw);max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;box-sizing:border-box;background:#12354a;border:5px solid #d6a758;box-shadow:inset 0 0 0 4px #376b83,0 12px 0 #071825,0 20px 35px #000a;padding:clamp(12px,3vw,25px)"><header style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap"><strong style="font-size:clamp(17px,3vw,25px);color:#ffe5a0;text-shadow:2px 2px #14202d">✚ MedQuest · PARTIDAS</strong><button data-back>← VOLVER</button></header><p style="color:#bde5ed;font-size:13px;line-height:1.5">SELECCIONA UN ARCHIVO · ${SLOT_COUNT} ESPACIOS DISPONIBLES</p><div data-slots role="region" aria-label="Expedientes de guardado" tabindex="0"></div><p style="font-size:11px;color:#9cc3d1">Los datos se guardan en este navegador y dispositivo.</p></section>`;
document.body.appendChild(root);
const style='background:#dfae60;color:#152f43;border:3px solid #ffdb94;box-shadow:3px 3px #071b28;font:bold 13px monospace;padding:9px 12px;cursor:pointer;margin:3px';
const polish=document.createElement('style');
polish.textContent='#hh-slot-selection-v2 [data-slots]{display:grid;gap:12px;min-height:0;overflow:auto;overscroll-behavior:contain;padding:3px;grid-template-columns:minmax(0,1fr);align-content:start}#hh-slot-selection-v2 [data-slots]>div{min-width:0;overflow-wrap:anywhere}@media(min-width:660px){#hh-slot-selection-v2 [data-slots]{grid-template-columns:repeat(2,minmax(0,1fr))}}#hh-slot-selection-v2 button{font-family:monospace!important;transition:filter .13s ease,transform .13s ease,box-shadow .13s ease;touch-action:manipulation}#hh-slot-selection-v2 button:hover{filter:brightness(1.18);transform:translateY(-3px) scale(1.025);box-shadow:4px 5px #071b28!important}#hh-slot-selection-v2 button:active{filter:brightness(.96);transform:translateY(2px) scale(.98);box-shadow:1px 1px #071b28!important}#hh-slot-selection-v2 button:focus-visible{outline:3px solid #77eeff;outline-offset:3px}@keyframes hhSlotAppear{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:translateY(0)}}#hh-slot-selection-v2 section{animation:hhSlotAppear .28s ease-out both}#hh-slot-selection-v2 [data-slots]>div{animation:hhSlotAppear .32s ease-out both}#hh-slot-selection-v2 [data-slots]>div:nth-child(2){animation-delay:.08s}#hh-slot-selection-v2 [data-slots]>div:nth-child(3){animation-delay:.16s}@media(prefers-reduced-motion:reduce){#hh-slot-selection-v2 section,#hh-slot-selection-v2 [data-slots]>div{animation:none!important}#hh-slot-selection-v2 button{transition:none!important}}@media(max-width:510px){#hh-slot-selection-v2 [data-slots] button{display:inline-block;width:100%;margin:4px 0!important}}';
root.appendChild(polish);
root.querySelector('[data-back]').style.cssText=style;
root.querySelector('[data-back]').addEventListener('pointerdown',event=>{event.stopPropagation();});
root.querySelector('[data-back]').addEventListener('click',event=>{
 event.preventDefault();event.stopPropagation();
 runtimeScene._hhSlotPickerDismissed=true;
 runtimeScene._hhGoBackToMenu=true;
 root.remove();
});
const box=root.querySelector('[data-slots]');
function openSlotDialog(trigger,title,fields,submitLabel,onSubmit){
  const panel=root.querySelector('section');
  if(panel.inert)return;
  const overlay=document.createElement('div');
  overlay.style.cssText='position:absolute;inset:0;display:grid;place-items:center;padding:16px;box-sizing:border-box;background:#061521bd;pointer-events:auto;';
  overlay.innerHTML=`<form role="dialog" aria-modal="true" aria-labelledby="hh-slot-dialog-title" style="width:min(420px,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:#12354a;color:#fce6b1;border:4px solid #d6a758;padding:clamp(12px,4vw,24px);font:15px/1.4 monospace">
    <div id="hh-slot-dialog-title">${title}</div>${fields}<p data-error role="status"></p>
    <button type="submit">${submitLabel}</button><button type="button" data-cancel>Cancelar</button></form>`;
  const form=overlay.querySelector('form'),input=overlay.querySelector('input');
  const cancel=overlay.querySelector('[data-cancel]'),error=overlay.querySelector('[data-error]');
  overlay.querySelectorAll('button').forEach(button=>button.style.cssText=style);
  const initialFocus=input||cancel;
  const focusInitial=()=>{
    if(overlay.isConnected&&document.activeElement!==initialFocus)initialFocus.focus({preventScroll:true});
  };
  const focusPreview=()=>{
    if(!document.hasFocus())window.focus();
    focusInitial();
  };
  const restoreFocus=()=>{
    if(overlay.isConnected&&!overlay.contains(document.activeElement))focusInitial();
  };
  const focusEvents=new AbortController();
  window.addEventListener('focus',restoreFocus,{signal:focusEvents.signal});
  const close=(restoreTrigger=false)=>{
    focusEvents.abort();
    overlay.remove();
    panel.inert=false;
    if(restoreTrigger&&trigger.isConnected)trigger.focus({preventScroll:true});
  };
  cancel.onclick=()=>close(true);
  for(const type of ['pointerdown','touchstart','touchend','keyup','keypress']){
    overlay.addEventListener(type,event=>event.stopPropagation());
  }
  overlay.addEventListener('keydown',event=>{
    event.stopPropagation();
    if(event.key==='Escape'&&!event.isComposing){event.preventDefault();close(true);}
  });
  input?.addEventListener('pointerdown',focusPreview);
  input?.addEventListener('click',focusPreview);
  form.onsubmit=event=>{
    event.preventDefault();
    onSubmit({input,error,close,focusInitial});
  };
  panel.inert=true;
  root.appendChild(overlay);
  focusPreview();
  window.requestAnimationFrame(restoreFocus);
  window.setTimeout(restoreFocus,180);
}
function askDoctorName(trigger,createSlot){
  openSlotDialog(trigger,'Nombre del doctor',`<label style="display:block;margin-top:8px">
    <input type="text" aria-labelledby="hh-slot-dialog-title" inputmode="text" required autocomplete="off" style="box-sizing:border-box;width:100%;padding:9px;font:inherit;color:#152f43;background:#fff;pointer-events:auto;user-select:text;-webkit-user-select:text"></label></label>
    <p>Usaremos este nombre en tus recetas y en el ranking.</p>`,'Crear partida',({input,error,close,focusInitial})=>{
    const name=input.value.trim().replace(/^dr(?:\.\s*|\s+)/i,'').trim();
    if(name.length<3||name.length>18){error.textContent='Escribe un nombre de 3 a 18 caracteres.';focusInitial();return;}
    if(createSlot(name)){close();return;}
    error.textContent='No se pudo crear la partida.';
  });
}
function askDeleteSlot(trigger,index){
  openSlotDialog(trigger,'Eliminar expediente '+(index+1),'<p>Esta acción no se puede deshacer.</p>','Eliminar',({error,close})=>{
    const slots=read();
    slots[index]=null;
    if(!write(slots)){error.textContent='No se pudo eliminar el expediente.';return;}
    close();
    render();
    box.children[index]?.querySelector('button')?.focus({preventScroll:true});
  });
}
const hasClearedEasy=slot=>slot?.easyCleared===true||(Number(slot?.difficulty)===1&&slot.clinic?.done===true&&slot.clinic.order?.length>0&&slot.clinic.index>=slot.clinic.order.length);
function showDifficulty(slot){
  game._hhDifficultyRequest={easyCleared:hasClearedEasy(slot)};
  runtimeScene._hhSlotPickerDismissed=true;
  root.remove();
}
function selectSlot(i,slot,resume){
  game._hhSlot=i;
  game._hhDoctorName=slot.name;
  game._hhRestore=resume?slot:null;
  if(slot.clinic){
    try{
      for(const [key,value] of Object.entries(slot.stores||{})){
        if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);
      }
    }catch(e){}
    game._hhProgress=null;game._hhExtra=null;game._hhEnhancements=null;
  }
  if(!resume){showDifficulty(slot);return;}
  game.getVariables().get('Dificultad').setNumber(slot.difficulty||1);
  runtimeScene._hhSlotPickerDismissed=true;
  root.remove();
  runtimeScene._hhStartLoading=true;
}
const requestedSlot=game._hhChooseDifficultySlot;
delete game._hhChooseDifficultySlot;
if(Number.isInteger(requestedSlot)&&requestedSlot>=0&&requestedSlot<SLOT_COUNT){
  const slot=read()[requestedSlot];
  if(slot?.clinic?.done){selectSlot(requestedSlot,slot,false);return;}
}
function render(){box.replaceChildren();const slots=read();for(let i=0;i<SLOT_COUNT;i++){
const slot=slots[i],card=document.createElement('div');card.style.cssText='background:#0a2536;border:3px solid #608fa2;box-shadow:inset 0 0 0 2px #23495e;padding:13px';
const h=document.createElement('div');h.style.cssText='font:bold 17px monospace;color:#ffdd94;margin-bottom:8px';h.textContent='▣ EXPEDIENTE '+(i+1)+' — '+(slot?slot.name:'VACÍO');card.appendChild(h);
const info=document.createElement('div');info.style.cssText='font:13px/1.6 monospace;color:#c8e7eb;margin-bottom:8px';info.textContent=slot?'Dificultad: '+(['Fácil','Normal','Difícil'][Number(slot.difficulty||1)-1]||'Normal')+' · Paciente: '+(Math.min(10,(slot.clinic?.index||0)+1))+'/10 · Puntos: '+(slot.clinic?._hhUnifiedPoints??slot.clinic?._hhTimeEarned??(slot.clinic?.score||0)*100):'Disponible para una nueva partida';card.appendChild(info);
const button=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.style.cssText=style;b.onclick=fn;card.appendChild(b)};
if(slot){button(slot.clinic?'▶ CONTINUAR':'▶ ELEGIR DIFICULTAD',()=>selectSlot(i,slot,Boolean(slot.clinic)));
if(slot.clinic?.done)button('＋ NUEVA JORNADA',()=>selectSlot(i,slot,false));
button('✕ ELIMINAR',event=>askDeleteSlot(event.currentTarget,i));
}else button('＋ CREAR PARTIDA',event=>askDoctorName(event.currentTarget,name=>{const a=read();if(a[i])return false;a[i]={name,difficulty:1,clinic:null,stores:{},updated:Date.now()};if(!write(a))return false;game._hhSlot=i;game._hhDoctorName=name;game._hhRestore=null;game._hhProgress=null;game._hhExtra=null;game._hhEnhancements=null;try{['hospitalH_progress_v1','hospitalH_extra_v2'].forEach(k=>localStorage.removeItem(k))}catch(e){}showDifficulty(a[i]);return true}));
box.appendChild(card)}}render();
})();
};
gdjs.w_95partidasCode.userFunc0xdbeca8 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const x=document.getElementById('hh-save-hud-v1');if(x)x.remove();}
};
gdjs.w_95partidasCode.userFunc0xaff8d0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const x=document.getElementById('hh-save-menu-v1');if(x)x.remove();}
};
gdjs.w_95partidasCode.userFunc0xd02210 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const g=document.getElementById('hh-help-guide-v1');if(g)g.remove();}
};
gdjs.w_95partidasCode.userFunc0x15939d0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-help-guide-v1');if(e)e.remove();}
};
gdjs.w_95partidasCode.userFunc0xdbed48 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const el=document.getElementById('hh-progression-root');if(el)el.remove();}
};
gdjs.w_95partidasCode.userFunc0xa1cf40 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-triple-expansion');if(e)e.remove();}
};
gdjs.w_95partidasCode.userFunc0xf709d0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){for(const id of ['hh-extra-hud','hh-extra-panel','hh-extra-toast','hh-stats-button','hh-stats-panel']){const el=document.getElementById(id);if(el)el.remove();}}
};
gdjs.w_95partidasCode.userFunc0xa64668 = function GDJSInlineCode(runtimeScene) {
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
};
gdjs.w_95partidasCode.userFunc0xa167f0 = function GDJSInlineCode(runtimeScene) {
// Limpieza de paneles exclusivos del consultorio al cambiar de escena.
if (typeof document !== 'undefined') {
  for (const id of ['hh-progression-root','hh-medical-extension']) {
    const node = document.getElementById(id);
    if (node) node.remove();
  }
}

};
gdjs.w_95partidasCode.userFunc0xa0b0e8 = function GDJSInlineCode(runtimeScene) {
// MedQuest - Fondo adaptativo (solo visual; no modifica controles ni camaras).
(function(){
  const scene=runtimeScene;
  const layer=scene.getLayer('');
  if(!layer || typeof layer.getCameraWidth!=='function')return;
  const objs=scene.getObjects("NewSprite");
  if(!objs || !objs.length)return;
  const obj=objs[0];
  const cw=layer.getCameraWidth(),ch=layer.getCameraHeight();
  const cx=layer.getCameraX(),cy=layer.getCameraY();
  if(!Number.isFinite(cw)||!Number.isFinite(ch)||cw<=0||ch<=0)return;
  const left=cx-cw/2, right=cx+cw/2, top=cy-ch/2, bottom=cy+ch/2;
  const original={x:-56.0,y:-31.0,w:1375.0,h:770.0};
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
gdjs.w_95partidasCode.eventsList0 = function(runtimeScene) {

{


gdjs.w_95partidasCode.userFunc0x131b7f8(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xdf1940(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xf0d668(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xdbeca8(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xaff8d0(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xd02210(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0x15939d0(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xdbed48(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xa1cf40(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xf709d0(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xa64668(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xa167f0(runtimeScene);

}


{


gdjs.w_95partidasCode.userFunc0xa0b0e8(runtimeScene);

}


};

gdjs.w_95partidasCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.w_95partidasCode.GDNewSpriteObjects1.length = 0;
gdjs.w_95partidasCode.GDlb_9595dificultadObjects1.length = 0;
gdjs.w_95partidasCode.GDbtn_9595atrasObjects1.length = 0;
gdjs.w_95partidasCode.GDbtn_9595facilObjects1.length = 0;
gdjs.w_95partidasCode.GDbtn_9595NormalObjects1.length = 0;
gdjs.w_95partidasCode.GDbtn_9595AvanzadoObjects1.length = 0;
gdjs.w_95partidasCode.GDHH_9595ayuda_9595dificultadObjects1.length = 0;

gdjs.w_95partidasCode.eventsList0(runtimeScene);
gdjs.w_95partidasCode.GDNewSpriteObjects1.length = 0;
gdjs.w_95partidasCode.GDlb_9595dificultadObjects1.length = 0;
gdjs.w_95partidasCode.GDbtn_9595atrasObjects1.length = 0;
gdjs.w_95partidasCode.GDbtn_9595facilObjects1.length = 0;
gdjs.w_95partidasCode.GDbtn_9595NormalObjects1.length = 0;
gdjs.w_95partidasCode.GDbtn_9595AvanzadoObjects1.length = 0;
gdjs.w_95partidasCode.GDHH_9595ayuda_9595dificultadObjects1.length = 0;


return;

}

gdjs['w_95partidasCode'] = gdjs.w_95partidasCode;
