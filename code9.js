gdjs.w_95pantalla_95juegoCode = {};
gdjs.w_95pantalla_95juegoCode.localVariables = [];
gdjs.w_95pantalla_95juegoCode.idToCallbackMap = new Map();
gdjs.w_95pantalla_95juegoCode.GDw_9595pantalla_9595juegoObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDw_9595pantalla_9595juegoObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDNewSpriteObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDNewSpriteObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDNewSprite2Objects1= [];
gdjs.w_95pantalla_95juegoCode.GDNewSprite2Objects2= [];
gdjs.w_95pantalla_95juegoCode.GDNewSprite3Objects1= [];
gdjs.w_95pantalla_95juegoCode.GDNewSprite3Objects2= [];
gdjs.w_95pantalla_95juegoCode.GDtxt_9595cronometroObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDtxt_9595cronometroObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDNewSprite4Objects1= [];
gdjs.w_95pantalla_95juegoCode.GDNewSprite4Objects2= [];
gdjs.w_95pantalla_95juegoCode.GDNewSprite5Objects1= [];
gdjs.w_95pantalla_95juegoCode.GDNewSprite5Objects2= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595tituloObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595tituloObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595casoObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595casoObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595aObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595aObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595bObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595bObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595cObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595cObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595resultadoObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595resultadoObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595progresoObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595progresoObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDExpedientePergaminoObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDExpedientePergaminoObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595cerrarObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDmed_9595cerrarObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDMenuPausaHospitalObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDMenuPausaHospitalObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDHH_9595Telefono_9595VibracionObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDHH_9595Telefono_9595VibracionObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDHH_9595Monitor_9595PulsoObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDHH_9595Monitor_9595PulsoObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDHH_9595Reloj_9595MedicoObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDHH_9595Reloj_9595MedicoObjects2= [];
gdjs.w_95pantalla_95juegoCode.GDHH_9595Marco_9595Ventanilla_9595FrontalObjects1= [];
gdjs.w_95pantalla_95juegoCode.GDHH_9595Marco_9595Ventanilla_9595FrontalObjects2= [];


gdjs.w_95pantalla_95juegoCode.userFunc0x1804b38 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95pantalla_95juegoCode.userFunc0x8dbff8 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95pantalla_95juegoCode.userFunc0xdbed48 = function GDJSInlineCode(runtimeScene) {
"use strict";
if(typeof document==='undefined'||runtimeScene._hhHandoffScheduled)return;
const cover=document.getElementById('hh-consultorio-tutorial')||document.getElementById('hh-cinematic-pixel-v1');
if(!cover)return;
runtimeScene._hhHandoffScheduled=true;
// Conservar la cinemática hasta que el consultorio haya pintado un cuadro.
requestAnimationFrame(()=>requestAnimationFrame(()=>cover.remove()));
};
gdjs.w_95pantalla_95juegoCode.userFunc0xf705f0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-slot-selection-v2');if(e)e.remove()}
};
gdjs.w_95pantalla_95juegoCode.userFunc0xd02210 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const x=document.getElementById('hh-save-menu-v1');if(x)x.remove();}
};
gdjs.w_95pantalla_95juegoCode.userFunc0xa167f0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const g=document.getElementById('hh-help-guide-v1');if(g)g.remove();}
};
gdjs.w_95pantalla_95juegoCode.userFunc0x17153e0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-help-guide-v1');if(e)e.remove();}
};
gdjs.w_95pantalla_95juegoCode.userFunc0xdf1940 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const old=document.getElementById('hh-stats-button');if(old)old.remove();}
};
gdjs.w_95pantalla_95juegoCode.userFunc0xa71e50 = function GDJSInlineCode(runtimeScene) {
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
// Cierra el interrogatorio ANTES de ejecutar el boton SALIR del consultorio.
(function(){
 if(runtimeScene._hhLeavingClinic)return;
 const exit=runtimeScene.getObjects('NewSprite4')[0];
 if(!exit||runtimeScene.getVariables().get('MenuPausaActiva').getAsNumber()!==0)return;
 const down=gdjs.evtTools.input.isMouseButtonPressed(runtimeScene,'Left');
 const fresh=down&&!runtimeScene._hhExitPressPrev;
 runtimeScene._hhExitPressPrev=down;
 if(!fresh)return;
 const x=gdjs.evtTools.input.getCursorX(runtimeScene,'',0);
 const y=gdjs.evtTools.input.getCursorY(runtimeScene,'',0);
 if(x>=exit.getX()&&x<=exit.getX()+exit.getWidth()&&y>=exit.getY()&&y<=exit.getY()+exit.getHeight()){
  if(typeof runtimeScene._hhDestroyQuiz==='function')runtimeScene._hhDestroyQuiz();
  else if(typeof document!=='undefined'){
   for(const id of ['hh-interrogatorio-caso-v1','hh-interrogatorio-fondo-v2']){
    const node=document.getElementById(id);if(node)node.remove();
   }
  }
 }
})();
};
gdjs.w_95pantalla_95juegoCode.mapOfGDgdjs_9546w_959595pantalla_959595juegoCode_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.w_95pantalla_95juegoCode.GDNewSprite4Objects1});
gdjs.w_95pantalla_95juegoCode.userFunc0xeefcf8 = function GDJSInlineCode(runtimeScene) {
"use strict";
(function () {
  if (typeof document === 'undefined') return;
  const scene = runtimeScene;
  const game = scene.getGame();
  const clinic = game._clinic;
  const id = 'medquest-expediente-chapulin';
  const slotsKey = 'hospitalH_save_slots_v1';
  const phone = scene.getObjects('HH_Telefono_Vibracion')[0];
  const canvas = game.getRenderer().getCanvas?.() || document.querySelector('canvas');
  if (!canvas || !phone || !clinic || clinic.scene !== scene || scene._hhLeavingClinic) return;

  const secret = scene._medQuestChapulin || (scene._medQuestChapulin = {
    count: 0, lastTap: 0, root: null, unlocked: false
  });

  function stop() {
    clearTimeout(secret.transition);
    secret.root?.remove();
    secret.root = null;
    secret.count = 0;
    if (secret.previousFocus?.isConnected) secret.previousFocus.focus({preventScroll:true});
  }

  function sound(chirp) {
    if (game._medAudio?.sound === false) return;
    const volume = Math.max(0, Math.min(100, Number(game._medAudio?.effectsVolume ?? 60)));
    if (!volume) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      const audio = secret.audio || (secret.audio = new Audio());
      audio.resume().catch(() => {});
      const notes = chirp ? [3100, 3650, 3300] : [580, 740, 580, 740];
      notes.forEach((frequency, i) => {
        const time = audio.currentTime + i * (chirp ? 0.09 : 0.13);
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(volume * 0.0008, time + 0.016);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.1);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start(time);
        oscillator.stop(time + 0.11);
      });
    } catch {}
  }

  function award() {
    secret.unlocked = true;
    try {
      const slots = JSON.parse(localStorage.getItem(slotsKey) || '[]');
      const slot = Array.isArray(slots) && Number.isInteger(game._hhSlot) ? slots[game._hhSlot] : null;
      if (slot) {
        slot.chapulinArchived = true;
        localStorage.setItem(slotsKey, JSON.stringify(slots));
      }
    } catch {}
  }

  function openCall() {
    const suspects = [
      ['Pedro', 'El desconfiado', 'Asegura que sospechaba de una traición desde hacía semanas. Dice que advirtió al grupo, pero nadie lo escuchó.', 'Yo sabía que algo raro estaba pasando, pero no tengo pruebas.'],
      ['José', 'El observador', 'Vio a uno de sus amigos hablando a escondidas con una persona relacionada con otro integrante del grupo.', 'No vi bien su rostro. Solo recuerdo que parecía demasiado tranquilo.'],
      ['Martín', 'El bromista', 'Al principio pensó que todo era una broma, hasta que encontró mensajes misteriosos.', 'Yo siempre hago bromas, pero esto ya se pasó de lanza.'],
      ['Adrián', 'El investigador', 'Fue quien comenzó a reunir las evidencias. Sospecha que el responsable está intentando culpar a otro.', 'El culpable está entre nosotros. Lo peor es que todavía se hace nuestro amigo.'],
      ['Israel', 'El testigo silencioso', 'Asegura conocer un detalle importante, pero teme equivocarse y destruir una amistad.', 'Hay algo que no me cuadra… alguien está mintiendo sobre dónde estuvo esa noche.'],
      ['Víctor', 'El amigo ejemplar', 'Se mostró sorprendido por lo ocurrido. Fue de los primeros en ofrecer ayuda para encontrar al responsable.', '¿Yo? Ni enterado de lo que pasó. Pero si necesitan ayuda, aquí estoy.']
    ];
    const portraits = {Víctor: [0, 0], Adrián: [50, 0], Martín: [100, 0], Pedro: [0, 100], José: [50, 100], Israel: [100, 100]};
    const portraitLoader = game.getResourceLoader?.();
    const portraitFile = portraitLoader?.getResource('chapulin_retratos.png')?.file;
    const portraitUrl = portraitFile && portraitLoader.getFullUrl(portraitFile);
    const clues = [
      ['La conversación eliminada', 'Copia recuperada a las 23:47. Solo queda una frase: «Si necesitan ayuda, aquí estoy». El nombre del remitente fue borrado.'],
      ['El registro de entrada', 'A las 23:52 alguien usó el gafete de visitas que se había prestado a quien ofreció ayudar con la investigación. La cámara solo muestra una manga blanca.'],
      ['El testimonio contradictorio', 'Una declaración asegura que su autor salió antes de las once. En el audio de las 23:55, la misma persona pregunta si puede ayudar a ordenar los expedientes.'],
      ['El mensaje de advertencia', 'Una nota anónima dice: «No busques a quien se fue primero. Pregúntate quién quiso enterarse de todo antes que los demás».'],
      ['El detalle olvidado', 'La última grabación repite, con la misma pausa: «Pero si necesitan ayuda, aquí estoy». Al fondo se oye el cierre de un cajón. Allí guardaban la fotografía del grupo.']
    ];
    const readClues = new Set();
    let accusation = '';
    let page = 'llamada';
    const root = document.createElement('div');
    root.id = id;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'El expediente del Chapulín');
    root.innerHTML = `<style>
#medquest-expediente-chapulin{position:fixed;inset:0;z-index:2147483647;background:#081119ef;display:grid;place-items:center;padding:12px;box-sizing:border-box;color:#f8e9c9;font:clamp(14px,1.7vw,17px)/1.55 monospace}
#medquest-expediente-chapulin .chap-card{width:min(830px,100%);max-height:calc(100dvh - 24px);box-sizing:border-box;overflow:auto;overscroll-behavior:contain;background:#142b36;border:4px solid #b88d50;box-shadow:0 0 0 3px #342819;padding:clamp(14px,3vw,30px)}
#medquest-expediente-chapulin h1,#medquest-expediente-chapulin h2{line-height:1.23;color:#ffdb95;margin:.4em 0 .7em;overflow-wrap:anywhere}
#medquest-expediente-chapulin .chap-actions{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}
#medquest-expediente-chapulin button{background:#22414c;border:2px solid #b88d50;color:#ffebc2;font:inherit;min-height:44px;padding:6px 12px;cursor:pointer}
#medquest-expediente-chapulin button:focus-visible{outline:3px solid #f7d586;outline-offset:2px}
#medquest-expediente-chapulin button[aria-pressed=true],#medquest-expediente-chapulin button.chap-next{background:#e0b66e;color:#15252d}
#medquest-expediente-chapulin button:disabled{opacity:.62;cursor:default}
#medquest-expediente-chapulin .chap-file{padding:14px;background:#0e2029;border-left:3px solid #b88d50;overflow-wrap:anywhere}
#medquest-expediente-chapulin .chap-portraits{display:flex;gap:8px;flex-wrap:wrap}
#medquest-expediente-chapulin .chap-portrait{display:grid;place-items:center;width:88px;height:88px;border:2px solid #b88d50;color:#e9c781;font-size:26px;margin:0 0 8px}
#medquest-expediente-chapulin .chap-file .chap-portrait{width:clamp(96px,22vw,148px);height:clamp(96px,22vw,148px)}
#medquest-expediente-chapulin .chap-portrait{background-repeat:no-repeat;background-size:300% 200%;image-rendering:pixelated;box-sizing:border-box}
#medquest-expediente-chapulin.chap-night{background:#030607}
#medquest-expediente-chapulin.chap-night .chap-card{animation:chap-fade .65s ease-out}
@keyframes chap-fade{0%{opacity:1}35%{opacity:.25}65%{opacity:.8}100%{opacity:1}}
@media(prefers-reduced-motion:reduce){#medquest-expediente-chapulin.chap-night .chap-card{animation:none}}
</style><section class="chap-card" tabindex="-1"></section>`;
    const card = root.querySelector('.chap-card');
    const make = (tag, text, parent = card) => {
      const element = document.createElement(tag);
      element.textContent = text;
      parent.appendChild(element);
      return element;
    };
    const button = (label, action, parent = card, primary = false) => {
      const element = make('button', label, parent);
      element.type = 'button';
      if (primary) element.className = 'chap-next';
      element.onclick = action;
      return element;
    };
    const actions = () => { const row = make('div', ''); row.className = 'chap-actions'; return row; };
    const file = () => { const section = make('section', ''); section.className = 'chap-file'; return section; };
    const portrait = (name, parent) => {
      const frame = make('div', name.slice(0, 2).toUpperCase(), parent);
      frame.className = 'chap-portrait';
      if (portraitUrl && portraits[name]) {
        frame.textContent = '';
        frame.setAttribute('role', 'img');
        frame.setAttribute('aria-label', name);
        frame.style.backgroundImage = 'url(' + JSON.stringify(portraitUrl) + ')';
        frame.style.backgroundPosition = portraits[name].map(value => value + '%').join(' ');
      }
    };
    function show(next) {
      page = next;
      card.replaceChildren();
      button('Cerrar y volver al consultorio', stop);
      if (page === 'llamada') {
        make('h1', 'Llamada de medianoche');
        make('blockquote', '«Doctor, hay un expediente que nunca debió archivarse».');
      } else if (page === 'historia') {
        make('h1', 'MedQuest: El expediente del Chapulín');
        make('p', 'Caso secreto #001 — «La traición de la bata blanca»');
        make('p', 'Todo comenzó una noche tranquila en el hospital. Seis amigos, Víctor, Pedro, José, Martín, Adrián e Israel, llevaban años compartiendo aventuras y secretos. Su amistad parecía imposible de romper.');
        make('p', 'Pero una noche alguien cruzó una de las reglas no escritas del grupo. Se había convertido en un chapulín. La noticia se extendió rápidamente y los seis fueron citados al consultorio para rendir su declaración.');
        button('Revisar declaraciones', () => show('declaraciones'), actions(), true);
      } else if (page === 'declaraciones') {
        make('h1', 'Expediente de los sospechosos');
        const row = actions(), dossier = file();
        const select = ([name, subtitle, description, reply]) => {
          dossier.replaceChildren();
          portrait(name, dossier);
          make('h2', name + ' — ' + subtitle, dossier);
          make('p', description, dossier);
          make('blockquote', '«' + reply + '»', dossier);
          for (const item of row.children) item.setAttribute('aria-pressed', String(item.textContent === name));
        };
        suspects.forEach(suspect => button(suspect[0], () => select(suspect), row));
        select(suspects[0]);
        const nav = actions();
        button('Volver a la historia', () => show('historia'), nav);
        button('Abrir archivo confidencial', () => show('pistas'), nav, true);
      } else if (page === 'pistas') {
        make('h1', 'Archivo confidencial');
        const count = make('p', 'Pistas revisadas: ' + readClues.size + ' / 5');
        count.setAttribute('aria-live', 'polite');
        const row = actions(), evidence = file(), nav = actions();
        make('p', 'Selecciona una pista para abrirla.', evidence);
        button('Volver a las declaraciones', () => show('declaraciones'), nav);
        const proceed = button('Registrar sospecha', () => show('sospecha'), nav, true);
        proceed.disabled = readClues.size !== clues.length;
        clues.forEach(([label, detail], index) => {
          const item = button((index + 1) + '. ' + label, () => {
            readClues.add(index);
            item.textContent = '✓ ' + (index + 1) + '. ' + label;
            count.textContent = 'Pistas revisadas: ' + readClues.size + ' / 5';
            evidence.replaceChildren();
            make('h2', label, evidence);
            make('p', detail, evidence);
            proceed.disabled = readClues.size !== clues.length;
          }, row);
          if (readClues.has(index)) item.textContent = '✓ ' + item.textContent;
        });
      } else if (page === 'sospecha') {
        make('h1', '¿Quién crees que fue?');
        make('p', 'Antes de cerrar el expediente, cita a una persona para una última pregunta.');
        const statements = {
          Pedro: ['¿Pensaste que yo mandé la advertencia para cubrirme?', 'Pedro saca una copia de la nota anónima. Dice que la escribió después de que alguien le pidiera cambiar la hora de su declaración. Rodeó la hora original para no olvidarla: 23:52.'],
          José: ['Vi la manga, doctor. Siempre dije que no vi la cara.', 'José recuerda un detalle que omitió por vergüenza. Quien llevaba la bata se la había puesto al revés. Alcanzó a verle el nombre bordado a la altura de la nuca, pero solo leyó dos letras: I y N.'],
          Martín: ['La broma del gafete fue mía. Lo del expediente, no.', 'Martín explica que apuntó los préstamos de gafetes en el reverso de una cuenta. «Visitas, 23:41» tiene un nombre encima escrito a mano. Alguien lo tachó con dos líneas de tinta negra.'],
          Adrián: ['¿Por qué yo? Fui quien reunió las pruebas.', 'El doctor menciona el cajón, sin decir qué había dentro. Adrián baja la voz. «La foto no prueba nada». El doctor deja el bolígrafo sobre la mesa. Todavía no le había hablado de ninguna foto.'],
          Israel: ['Esa noche dije que no estaba seguro. Ahora sí.', 'Israel reconoce la voz que pidió mover el expediente. Antes de salir, entrega una memoria con la grabación completa. «Me pidió que borrara los últimos doce segundos. Guardé una copia».'],
          Víctor: ['Esa frase es mía. Lo del teléfono es otra cosa.', 'Víctor abre el chat en su teléfono. Ahí está «Si necesitan ayuda, aquí estoy», pero el mensaje es de la tarde. Más abajo, a las 23:46, alguien respondió a su mensaje con una sola palabra: «Copiado». La cuenta era del grupo.']
        };
        const row = actions(), response = file(), nav = actions();
        response.setAttribute('aria-live', 'polite');
        button('Volver a las pistas', () => show('pistas'), nav);
        const proceed = button('Volver al consultorio y revisar la foto', () => show('foto'), nav, true);
        const select = name => {
          accusation = name;
          response.replaceChildren();
          if (name) {
            make('h2', 'Última declaración de ' + name, response);
            make('blockquote', '«' + statements[name][0] + '»', response);
            make('p', statements[name][1], response);
          } else make('p', 'Selecciona a un sospechoso para escuchar su última declaración.', response);
          for (const item of row.children) item.setAttribute('aria-pressed', String(item.textContent === name));
          proceed.disabled = !name;
        };
        suspects.forEach(([name]) => button(name, () => select(name), row));
        select(accusation);
      } else if (page === 'foto') {
        make('h1', 'El salto de la traición');
        make('p', 'Son las 00:01. El consultorio está vacío. El teléfono suena una sola vez y se corta antes de que alcances a levantarlo.');
        make('p', 'En el cajón encuentras la fotografía de los seis. Detrás hay una nota y un sobre con dos copias del registro de entrada.');
        const group = make('div', '');
        group.className = 'chap-portraits';
        suspects.forEach(([name]) => portrait(name, group));
        make('blockquote', '«Seis amigos comenzaron esta historia. Cinco conservaron su palabra. Uno decidió saltar hacia donde jamás debió estar. Lo curioso es que nadie sospechó de quien más insistía en ayudar. Algunas personas no necesitan esconderse… basta con parecer inocentes».');
        const record = file();
        make('h2', 'Registro original · 23:52', record);
        make('p', 'En la copia que viste al principio, la línea de las 23:52 está tachada. En la de abajo quedó el relieve de la firma. Inclinas el papel bajo la lámpara. Se distinguen una A y dos trazos al final. Detrás del sobre hay una memoria marcada «00:12 · NO BORRAR».', record);
        button('Leer la transcripción de los últimos doce segundos', () => show('grabacion'), actions(), true);
      } else if (page === 'grabacion') {
        root.classList.add('chap-night');
        make('h1', 'Grabación recuperada');
        make('p', 'El audio comienza en mitad de una llamada. Se oye el cajón y, durante unos segundos, solo una respiración cerca del micrófono.');
        const transcript = file();
        make('h2', 'Transcripción · 23:55', transcript);
        make('p', '23:55:01 · Voz al teléfono: «¿Adrián? Israel guardó una copia. ¿Qué hacemos?»', transcript);
        make('p', '23:55:05 · Adrián: «Cambié la hora y dejé la frase de Víctor. Si me preguntan, yo estaba ayudando con la investigación».', transcript);
        make('p', '23:55:10 · Voz al teléfono: «Te pedí que hablaras con ellos».', transcript);
        make('p', '23:55:12 · Fin de la grabación.', transcript);
        button('Confrontar a Adrián', () => show('revelacion'), actions(), true);
      } else if (page === 'revelacion') {
        make('h1', 'Adrián era el chapulín');
        const confession = file();
        portrait('Adrián', confession);
        make('p', 'Cuando vuelves a encender la lámpara, Adrián está sentado frente al escritorio. Mira la memoria, luego la foto. Aprieta la mandíbula antes de hablar.', confession);
        make('blockquote', '«Sí, fui yo. Sabía lo que le había prometido y aun así seguí viéndola a escondidas. Cuando empezaron a preguntar, me ofrecí a reunir las pruebas para ver qué tenía cada quien. Cambié la hora y copié la frase de Víctor. Pensé que así lo iban a mirar a él».', confession);
        make('p', accusation === 'Adrián'
          ? 'Tu sospecha inicial se confirma. El investigador había organizado la búsqueda para saber cuánto tiempo le quedaba antes de que lo descubrieran.'
          : 'Tu sospecha inicial fue ' + accusation + '. Al comparar el registro con la grabación, la acusación quedó descartada.', confession);
        make('p', 'Adrián se levanta. Antes de salir, empuja la foto hacia ti. «Déjala ahí. Mañana voy a volver y se los voy a decir yo».');
        button('Archivar expediente', () => { award(); sound(true); show('archivo'); }, actions(), true);
      } else {
        make('h1', 'CASO ARCHIVADO');
        make('p', 'Caso secreto #001 · Responsable confirmado: Adrián.');
        make('p', 'A la mañana siguiente, la fotografía ya no estaba en el cajón. La encontraron en recepción, junto a seis sillas que alguien había colocado en círculo.');
        make('p', '🏆 Logro secreto: Entre amigos hay saltos');
      }
      card.scrollTop = 0;
      card.focus({preventScroll:true});
    }
    root.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        if (scene._hospitalPause) scene._hospitalPause.esc = true;
        event.preventDefault();
        event.stopPropagation();
        stop();
      } else if (event.key === 'Tab') {
        const buttons = Array.from(card.querySelectorAll('button:not(:disabled)'));
        if (!buttons.length) return;
        const index = buttons.indexOf(document.activeElement);
        if (index < 0 || (!event.shiftKey && index === buttons.length - 1) || (event.shiftKey && index === 0)) {
          event.preventDefault();
          buttons[event.shiftKey ? buttons.length - 1 : 0].focus();
        }
      }
    });
    secret.previousFocus = document.activeElement;
    secret.root = root;
    secret.lastFrame = Date.now();
    document.body.appendChild(root);
    sound(false);
    show('llamada');
    secret.transition = setTimeout(() => {
      if (secret.root === root) show('historia');
    }, 2800);
  }

  if (!secret.canvasListener) {
    secret.canvasListener = event => {
      if (event.button !== 0 || secret.root || clinic.done || clinic.panel || clinic._hhRxOpen ||
          scene._hospitalPause?.active || scene._medQuestConsultModalOpen ||
          document.getElementById('hh-extra-panel') || document.getElementById('hh-consultorio-tutorial') ||
          document.getElementById('hh-cinematic-pixel-v1')) return;
      const rect = canvas.getBoundingClientRect();
      const layer = scene.getLayer('');
      const left = layer.convertInverseCoords(phone.getX(), phone.getY(), 0, [0, 0]);
      const right = layer.convertInverseCoords(phone.getX() + phone.getWidth(), phone.getY() + phone.getHeight(), 0, [0, 0]);
      const x = (event.clientX - rect.left) * game.getGameResolutionWidth() / rect.width;
      const y = (event.clientY - rect.top) * game.getGameResolutionHeight() / rect.height;
      if (x < left[0] || x > right[0] || y < left[1] || y > right[1]) {
        secret.count = 0;
        return;
      }
      const now = Date.now();
      secret.count = now - secret.lastTap <= 1800 ? secret.count + 1 : 1;
      secret.lastTap = now;
      if (secret.count === 10) openCall();
    };
    canvas.addEventListener('pointerdown', secret.canvasListener);
    scene._medQuestCloseChapulin = () => {
      stop();
      canvas.removeEventListener('pointerdown', secret.canvasListener);
      secret.audio?.close().catch(() => {});
    };
    if (!game._medQuestChapulinCleanup) {
      game._medQuestChapulinCleanup = true;
      gdjs.callbacksRuntimeSceneUnloaded.push(unloaded => unloaded._medQuestCloseChapulin?.());
    }
  }

  if (secret.root) {
    const now = Date.now();
    const elapsed = Math.max(0, now - secret.lastFrame);
    secret.lastFrame = now;
    for (const key of ['startedAt', '_hhPatientStartedAt', '_hhRxLastClock', 'end']) {
      if (Number.isFinite(clinic[key])) clinic[key] += elapsed;
    }
    if (Number.isFinite(game._hhExtra?._start)) game._hhExtra._start += elapsed;
    if (scene._hhTriple?.extreme) scene._hhTriple.deadline += elapsed;
  }
})();
};
gdjs.w_95pantalla_95juegoCode.userFunc0xea2a18 = function GDJSInlineCode(runtimeScene) {
const game=runtimeScene.getGame();
const p=runtimeScene._hospitalPause||(runtimeScene._hospitalPause={active:false,settings:false,esc:false,mouse:false,started:0});
const a=game._medAudio||(game._medAudio={volume:60,music:true,sound:true});
if(a.effectsVolume===undefined)a.effectsVolume=60;
if(a.animations===undefined)a.animations=true;
if(a.effectsVolume===undefined)a.effectsVolume=60;
if(!p.loaded){p.loaded=true;try{const v=JSON.parse(localStorage.getItem("medicina_audio_config")||"null");if(v){a.effectsVolume=v.effectsVolume??a.effectsVolume;if(typeof v.animations==='boolean')a.animations=v.animations;}}catch(e){}}
const save=()=>{try{localStorage.setItem("medicina_audio_config",JSON.stringify({volume:a.volume,music:a.music,sound:a.sound,effectsVolume:a.effectsVolume,animations:a.animations}));}catch(e){}};
const clinic=game._clinic;
function closePause(){
 if(!p.active)return;
 p.active=false;p.settings=false;
 const pausedMs=Math.max(0,Date.now()-p.started);
 if(clinic&&clinic.scene===runtimeScene){if(typeof clinic.end==='number')clinic.end+=pausedMs;if(Number.isFinite(clinic.startedAt))clinic.startedAt+=pausedMs;if(Number.isFinite(clinic._hhPatientStartedAt))clinic._hhPatientStartedAt+=pausedMs;clinic._hhRxLastClock=Date.now();}
 if(game._hhExtra&&Number.isFinite(game._hhExtra._start))game._hhExtra._start+=pausedMs;
 if(runtimeScene._hhMedicalUI&&Number.isFinite(runtimeScene._hhMedicalUI.started))runtimeScene._hhMedicalUI.started+=pausedMs;
 if(runtimeScene._hhTriple&&runtimeScene._hhTriple.extreme)runtimeScene._hhTriple.deadline+=pausedMs;
}
const esc=gdjs.evtTools.input.isKeyPressed(runtimeScene,"Escape");
const touchPause=runtimeScene._hhTouchPauseRequested;runtimeScene._hhTouchPauseRequested=false; if(!runtimeScene._medQuestChapulin?.root&&(touchPause||(esc&&!p.esc))&&!(clinic&&clinic._hhRxOpen)){if(p.settings){p.settings=false;p.lastHover=-1;}else if(p.active)closePause();else{p.active=true;p.started=Date.now();}}
p.esc=esc;
const ui=runtimeScene.getObjects("MenuPausaHospital")[0];
const x=gdjs.evtTools.input.getCursorX(runtimeScene,"",0),y=gdjs.evtTools.input.getCursorY(runtimeScene,"",0);
const buttons=[[438,258,843,322],[438,339,843,403],[438,421,843,485],[438,504,843,568]];
const hovered=p.active&&!p.settings?buttons.findIndex(b=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]):-1;
if(p.lastHover===undefined)p.lastHover=-1;
if(hovered!==p.lastHover){
 if(hovered>=0&&a.sound!==false&&Number(a.effectsVolume)>0){
  gdjs.evtTools.sound.playSound(runtimeScene,"ui_click.wav",false,Math.min(65,Number(a.effectsVolume)),1.12);
 }
 p.lastHover=hovered;
}
if(ui){ui.setZOrder(500);if(p.active&&!p.settings){ui.hide(false);const activeHover=(a.animations!==false&&hovered>=0);
const pressed=activeHover&&gdjs.evtTools.input.isMouseButtonPressed(runtimeScene,"Left");
ui.setAnimationName(activeHover?(String(hovered)+(pressed?"_pressed":"_hover")):"Normal");}else ui.hide();}
const mouse=gdjs.evtTools.input.isMouseButtonPressed(runtimeScene,"Left");
if(mouse&&!p.mouse&&p.active&&!p.settings&&hovered>=0){
 if(a.sound!==false&&Number(a.effectsVolume)>0)gdjs.evtTools.sound.playSound(runtimeScene,"ui_confirm.wav",false,Number(a.effectsVolume),1);
 if(hovered===0)closePause();
 else if(hovered===1){closePause();if(clinic&&clinic.scene===runtimeScene){clinic.panel=true;clinic.view="record";}}
 else if(hovered===2)p.settings=true;
 else if(hovered===3){closePause();runtimeScene._hhLeavingClinic=true;if(typeof runtimeScene._hhDestroyQuiz==='function')runtimeScene._hhDestroyQuiz();gdjs.evtTools.runtimeScene.replaceScene(runtimeScene,"w_menu",false);return;}
}
p.mouse=mouse;
runtimeScene._pauseActive=p.active;
runtimeScene.getVariables().get("MenuPausaActiva").setNumber(p.active?1:0);
game._medQuestSettingsPanel?.(runtimeScene, p.active && p.settings, () => {p.settings=false;p.lastHover=-1;});
};
gdjs.w_95pantalla_95juegoCode.userFunc0xa0b0e8 = function GDJSInlineCode(runtimeScene) {
"use strict";
const state=runtimeScene.getGame()._clinic||(runtimeScene.getGame()._clinic={});
if(runtimeScene._hhLeavingClinic)return;
if(state.goToMenu){state.goToMenu=false;if(state.resultsPanel){state.resultsPanel.remove();state.resultsPanel=null;}state.scene=null;runtimeScene._hhLeavingClinic=true;if(typeof runtimeScene._hhDestroyQuiz==='function')runtimeScene._hhDestroyQuiz();gdjs.evtTools.runtimeScene.replaceScene(runtimeScene,'w_menu',false);return;}
if(!runtimeScene._pauseActive){
const objs=n=>runtimeScene.getObjects(n);
const get=n=>objs(n)[0];
const put=(n,s)=>{const o=get(n);if(o)o.setString(String(s));};
const names=['med_titulo','med_caso','med_a','med_b','med_c','med_resultado','med_progreso'];
const globals=runtimeScene.getGame().getVariables();
const difficulty=Math.max(1,Math.min(3,globals.get('Dificultad').getAsNumber()||1));
const cases=[["«Anoche me empezó aquí, en el ombligo. Ya no puedo ni caminar derecho y mi mamá dice que estoy caliente. No he querido comer.»","Gastroenteritis viral","Apendicitis aguda","Pielonefritis aguda",1,"Orientación clínica: No se resuelve con receta domiciliaria; requiere valoración quirúrgica urgente. Datos del expediente: TA 118/74 mmHg · FC 104 lpm"],["«Tres meses con mucha sed y orino a cada rato, sobre todo en la noche. Bajé de peso sin hacer dieta y traigo comezón aquí en la ingle. A veces veo borroso.»","Diabetes mellitus tipo 2","Hipertiroidismo","Diabetes insípida",0,"Orientación clínica: Confirmar diabetes y evaluar función renal, contraindicaciones y posibles síntomas de descompensación. Datos del expediente: TA 138/86 mmHg · FC 88 lpm"],["«Cuatro días con tos y fiebre. Anoche sentí que me falta el aire. Me duele aquí, del lado derecho, cuando respiro hondo.»","Bronquitis aguda","Neumonía adquirida en la comunidad","Insuficiencia cardiaca descompensada",1,"Orientación clínica: Elegir según gravedad, comorbilidades, alergias y recomendaciones locales; no todas las neumonías son iguales. Datos del expediente: T 38.4 °C · FC 104 lpm"],["«Desde anteayer me arde al orinar y veo la orina rosada. Anoche me subió la fiebre y me duele la espalda baja, de este lado.»","Cistitis aguda no complicada","Pielonefritis aguda","Cólico renal por litiasis",1,"Orientación clínica: Tomar urocultivo y ajustar según susceptibilidad, embarazo, función renal y gravedad. Datos del expediente: T 39.0 °C · FC 112 lpm"],["«Desde hace años me dan estos dolores. Hoy primero vi una lucecita que me tapaba la mitad de la vista y a los 20 minutos empezó el dolor de un solo lado. La luz y el ruido me matan y vomité en el baño.»","Migraña con aura","Cefalea tensional","Sinusitis aguda",0,"Orientación clínica: Descartar signos neurológicos de alarma y contraindicaciones cardiovasculares. Datos del expediente: TA 112/70 mmHg · FC 76 lpm"],["«Desde hace tres noches me despierto con el pecho silbando y tos seca. Hoy no pude subir las escaleras de la escuela. Me pasa más cuando hay polvo o cuando corremos en educación física.»","Crisis asmática","Neumonía adquirida en la comunidad","Obstrucción por cuerpo extraño",0,"Orientación clínica: La dificultad respiratoria intensa exige atención urgente y reevaluación de respuesta. Datos del expediente: T 36.8 °C · FC 110 lpm"],["«Anoche cené tacos de carnitas y a las tres horas me empezó este dolor aquí, arriba del estómago, del lado derecho. Se me va hacia el omóplato. Vomité dos veces y amanecí caliente.»","Cólico biliar simple","Colecistitis aguda","Pancreatitis aguda",1,"Orientación clínica: Evaluación quirúrgica; no sustituir por antiácidos o laxantes. Datos del expediente: T 38.3 °C · FC 102 lpm"],["«Hace una hora, cuando estaba sentado viendo la tele, me empezó esto: siento una piedra aquí en el pecho. Me suda la frente y me duele el brazo izquierdo. No se me ha quitado.»","Angina estable de esfuerzo","Síndrome coronario agudo con elevación del ST","Pericarditis aguda",1,"Orientación clínica: La prioridad es reperfusión urgente; valorar contraindicaciones y monitorizar. Datos del expediente: FC 98 lpm · FR 22 rpm"],["«Tengo meses de cansancio; subo las escaleras y me falta el aire. Me mareo cuando me levanto rápido. Mi mamá dice que estoy pálida y traigo antojo de comer hielo todo el día. Se me cae mucho el pelo.»","Anemia ferropénica","Anemia megaloblástica por déficit de B12","Hipotiroidismo",0,"Orientación clínica: Investigar la causa de la pérdida o deficiencia de hierro antes de atribuirla solo a la dieta. Datos del expediente: TA 100/62 mmHg · FC 104 lpm"],["«Hace cuatro días me levanté con fiebre de casi 40 y me duele todo el cuerpo. Me arden los ojos cuando los muevo y me salieron ronchitas aquí en el pecho. Hoy ya me bajó la fiebre pero me duele la panza y no aguanto nada en el estómago.»","Dengue con signos de alarma","Influenza estacional","Fiebre tifoidea",0,"Orientación clínica: Dengue con signos de alarma requiere vigilancia hospitalaria; evitar aspirina e ibuprofeno. Datos del expediente: T 37.4 °C (bajó de 39.5 °C de los días previos) · FC 96 lpm"],["«Llevo tres semanas con las piernas hinchadas y la orina sale con espuma. Estoy más cansada que antes y la presión me ha salido alta en la farmacia.»","Nefropatía diabética con enfermedad renal crónica G3b A3","Glomerulonefritis membranosa primaria","Nefritis intersticial por analgésicos",0,"Orientación clínica: Valorar inhibidores SGLT2 y bloqueo del sistema renina-angiotensina según potasio y filtrado. Datos del expediente: Glucosa 186 mg/dL (70–110) · HbA1c 8.9 % (<7.0)"],["«Tengo tres días con gripa y dejé de ponerme la insulina porque no comía. Ahora tengo mucha sed, orino cada rato, me duele la panza y respiro raro. Mi novia dice que huelo a manzana.»","Cetoacidosis diabética desencadenada por infección y omisión de insulina","Estado hiperosmolar hiperglucémico","Acidosis láctica por metformina",0,"Orientación clínica: Potasio de 3.2 mEq/L documentado: corregir hipopotasemia y diferir insulina hasta superar 3.5 mEq/L, bajo vigilancia hospitalaria."],["«Llevo cinco días con más tos, la flema se puso verde y espesa, y hoy no puedo subir a mi casa sin pararme a descansar. Estoy usando el inhalador de rescate cada hora y no me compone.»","Exacerbación infecciosa de EPOC con acidosis respiratoria agudizada","Neumonía adquirida en la comunidad","Insuficiencia cardiaca descompensada",0,"Orientación clínica: Valorar antibióticos por datos de infección y ventilación no invasiva ante acidosis. Datos del expediente: Leucocitos 13 800/µL (4500–11 000) con 82 % neutrófilos · PCR 68 mg/L (<5)"],["«Llevo una semana con las piernas más hinchadas, me despierto ahogado a media noche y ya no aguanto acostado. Subí cuatro kilos de peso.»","Insuficiencia cardiaca aguda descompensada con fracción de eyección reducida y perfil congestivo","Neumonía adquirida en la comunidad","Tromboembolismo pulmonar",0,"Orientación clínica: Requiere monitorizar congestión, presión arterial, función renal y electrolitos. Datos del expediente: NT-proBNP 4 200 pg/mL (<125 para su edad) · Creatinina 1.5 mg/dL (basal 1.3)"],["«Me siento lenta, tengo frío todo el tiempo, se me cae el pelo y subí seis kilos sin comer más. Y estoy estreñida.»","Hipotiroidismo primario manifiesto por tiroiditis de Hashimoto, con abandono del tratamiento","Hipotiroidismo subclínico","Síndrome nefrótico por hipotiroidismo",0,"Orientación clínica: Reiniciar o ajustar bajo supervisión y controlar TSH; considerar comorbilidades cardiacas. Datos del expediente: TSH 38 mUI/L (0.4–4.0) · T4 libre 0.42 ng/dL (0.8–1.8)"],["«Vengo porque mi hija leyó que hay medicamentos más cómodos que el Sintrom, sin tantos análisis. Y a veces se me olvida la pastilla.»","Fibrilación auricular permanente con indicación de anticoagulación oral y riesgo embólico alto","Fibrilación auricular con indicación de antiagregación con aspirina","Fibrilación auricular paroxística de bajo riesgo embólico",0,"Orientación clínica: Elegir y ajustar según función renal, edad, interacciones y riesgo hemorrágico. Datos del expediente: Creatinina 1.6 mg/dL (0.7–1.2) · Depuración de creatinina estimada 28 mL/min/1.73 m² (>60)"],["«Desde ayer me falta el aire de repente y me duele aquí, del lado derecho, al respirar hondo. También se me hinchó la pantorrilla derecha y la siento caliente.»","Tromboembolismo pulmonar agudo con trombosis venosa profunda, de riesgo intermedio-bajo","Neumonía adquirida en la comunidad","Insuficiencia cardiaca descompensada",0,"Orientación clínica: Estratificar gravedad, contraindicaciones y necesidad de ingreso. Datos del expediente: Dímero D 4 800 ng/mL (<500) · Gasometría: pH 7.46, pO₂ 58 mmHg, pCO₂ 30 mmHg, bicarbonato 21 mEq/L"],["«Anoche me desperté con el pie hecho bolas, no aguanto ni la sábana. Ya me había pasado otras veces, pero nunca tan fuerte.»","Crisis aguda de gota en paciente con enfermedad renal crónica G4","Artritis séptica de la primera metatarsofalángica","Condrocalcinosis con crisis de seudogota",0,"Orientación clínica: En enfermedad renal avanzada evitar AINE de rutina; valorar alternativas e interacciones. Datos del expediente: Ácido úrico 9.8 mg/dL (3.5–7.2) · Creatinina 2.8 mg/dL (0.6–1.1)"],["«Mi esposa dice que amanecí hablando cosas sin sentido y que estoy muy dormido. No he ido al baño en cinco días.»","Encefalopatía hepática grado II precipitada por estreñimiento y recaída alcohólica","Peritonitis bacteriana espontánea como causa del deterioro","Hiponatremia profunda como causa principal del deterioro del sensorio",0,"Orientación clínica: Tratar precipitantes, vigilar hidratación y estado mental; valorar rifaximina en contextos indicados. Datos del expediente: Amonio 145 µmol/L (15–45) · Bilirrubina total 4.2 mg/dL (0.2–1.2)"],["«Vomité sangre dos veces y ahora hice del baño negro. Me mareo cuando me levanto y sudo frío.»","Hemorragia digestiva alta por úlcera gástrica con vaso visible, en paciente con antiinflamatorios","Hemorragia por várices esofágicas","Síndrome de Mallory-Weiss",0,"Orientación clínica: Tras hemostasia endoscópica y monitorización; suspender AINE desencadenantes. Datos del expediente: Hemoglobina 7.2 g/dL (13–17) · Hematocrito 22 %"],["Daniela llega caminando apoyada en su compañera de departamento. Está somnolienta, responde lento y entre pregunta y pregunta se queda mirando fijo. Respira profundo y rápido; al acercarse, el aliento tiene un olor dulce, parecido a acetona o fruta madura. Los ojos se ven hundidos y el pliegue de la piel del antebrazo se descuelga lento. Signos: 122 latidos ","Estado hiperglucémico hiperosmolar","Gastroenteritis aguda con deshidratación","Cetoacidosis diabética",2,"Orientación clínica: Cetoacidosis: tratamiento hospitalario monitorizado, no receta ambulatoria. Datos del expediente: Glucosa sérica: 412 mg/dL · pH arterial: 7.14"],["Ricardo entra caminando lento, con la mano derecha presionando el centro del pecho. La piel de la cara y el cuello está sudorosa y pálida; habla en frases cortas y se detiene a mitad de frase para respirar. Signos: 108 latidos por minuto, presión 148/92. Se queda inmóvil en la camilla, sin buscar ninguna posición que alivie; el dolor no cambia al respirar ho","Disección de aorta","Angina inestable","Infarto agudo de miocardio con elevación del ST de pared inferior",2,"Orientación clínica: Activar reperfusión urgente y revisar contraindicaciones. Datos del expediente: Troponina I ultrarreactiva: 3.6 ng/mL (control a las 3 h: 5.9) · CK-MB: 52 ng/mL"],["Fernanda entra caminando, pero se detiene a mitad del consultorio para terminar la frase que estaba diciendo. Habla en frases cortas, se le nota el pulso en el cuello y prefiere quedarse de pie apoyada en la camilla a sentarse. Signos: 118 latidos por minuto, presión 112/70, respiración 24 por minuto, oxigenación 89 % con aire ambiente. No hay fiebre ni tos ","Crisis de ansiedad con hiperventilación","Neumonía adquirida en la comunidad","Embolia pulmonar de rama lobar derecha",2,"Orientación clínica: Elegir según riesgo de sangrado, estabilidad hemodinámica y función renal. Datos del expediente: D-dímero: 2,850 ng/mL · Gasometría: pH: 7.49"],["Eduardo llega sudando, camina despacio con la cabeza y el cuello rígidos, como si llevara un collar puesto. Evita la luz del consultorio girando el cuerpo antes que los ojos. Al quererle flexionar el cuello, las rodillas se le doblan (Brudzinski) y resiste la extensión de la pierna (Kernig). En tórax y abdomen se ven puntitos morados que no se borran al pres","Migraña con aura","Meningitis viral (linfocitaria)","Meningitis bacteriana meningocócica",2,"Orientación clínica: Meningitis meningocócica: aislamiento, atención urgente y evaluación de contactos. Datos del expediente: LCR: presión de apertura: 27 cm H2O · LCR: leucocitos: 3,100/μL (92 % neutrófilos)"],["Alejandra entra encorvada hacia adelante, con las manos presionando el estómago alto y los ojos apretados. Llega con una bolsa de vómito reciente. Prefiere quedarse de pie o sentada inclinada hacia adelante; el dolor no cambia al acostarse de lado ni al presionar el abdomen. Signos: 110 latidos por minuto, presión 104/68, temperatura 37.8. El abdomen se ve d","Gastroenteritis aguda","Colecistitis aguda","Pancreatitis aguda alcohólica",2,"Orientación clínica: No indicar antibiótico preventivo de rutina; reevaluar volumen y complicaciones. Datos del expediente: Lipasa: 915 U/L · Amilasa: 680 U/L"],["Katia llega con un suéter puesto a pesar del calor del consultorio y trae un escalofrío reciente que le sacude los hombros. Al golpear suavemente con el borde de la mano la región lumbar derecha se encoge del dolor (Giordano positivo). Signos: 104 latidos por minuto, presión 108/70, temperatura 38.9. El abdomen está blando y sin puntos dolorosos; el bajo vie","Cólico renal por litiasis","Cistitis aguda no complicada","Pielonefritis aguda derecha (infección urinaria alta no complicada)",2,"Orientación clínica: Elegir según susceptibilidad, alergias y función renal; valorar gravedad. Datos del expediente: EGO: esterasa leucocitaria: +++ (positiva) · EGO: nitritos: Positivos"],["Bruno se sienta despacio y se apoya en el mostrador al levantarse. La palidez es visible en piel y conjuntivas; la lengua se ve lisa, brillante y roja (glositis). Al caminar por el consultorio hay una inestabilidad leve que compensa mirando el piso. Signos: 98 latidos por minuto, presión 104/64. La sensibilidad vibratoria en los tobillos está disminuida.","Talasemia menor","Anemia hemolítica autoinmune","Anemia megaloblástica por deficiencia de vitamina B12",2,"Orientación clínica: La vía depende de la causa y de la afectación neurológica; investigar malabsorción. Datos del expediente: Hemoglobina: 8.7 g/dL · Volumen corpuscular medio (VCM): 114 fL"],["Monserrat se sienta y no deja de mover las manos; al extenderlas hay un temblor fino y constante. La piel está cálida y húmeda. Los ojos se ven prominentes con la esclera visible entre el iris y el párpado superior, y al mirar hacia abajo el párpado se retrasa. En el cuello se palpa una tiroides aumentada de tamaño, lisa y sin dolor, que asciende con la degl","Feocromocitoma","Tiroiditis subaguda (de Quervain)","Enfermedad de Graves (hipertiroidismo autoinmune)",2,"Orientación clínica: Evaluar embarazo, contraindicaciones, hemograma, hígado y control de síntomas. Datos del expediente: TSH: 0.008 μUI/mL · T4 libre: 3.1 ng/dL"],["Ismael tose dos veces durante la presentación de la ficha; la tos seca primero y luego con flema delgada que se lleva en un pañuelo. Está adelgazado, con ropa amplia que no le queda de esta semana. Signos: 94 latidos por minuto, presión 110/70, temperatura 37.4. A la auscultación hay estertores en el vértice del pulmón derecho; el resto del examen es normal.","Cáncer de pulmón","Neumonía bacteriana aguda","Tuberculosis pulmonar",2,"Orientación clínica: Tratamiento supervisado con seguimiento, pruebas de sensibilidad y salud pública. Datos del expediente: Baciloscopia de esputo (tinción Ziehl-Neelsen): BAAR ++ (positiva) · GeneXpert MTB/RIF (estudio complementario): Mycobacterium tuberculosis detectado"],["Adrián llega con la mejilla derecha inflamada por la extracción dental, pálido y con una somnolencia leve que su madre comenta («hoy está despistado»). A la palpación del hipocondrio derecho hay dolor sin defensa ni rebote; en las escleras se aprecia un tinte amarillo tenue. Signos: 94 latidos por minuto, presión 110/70, temperatura 37.1.","Coledocolitiasis con colangitis","Hepatitis viral aguda","Hepatotoxicidad por paracetamol (sobredosis escalonada)",2,"Orientación clínica: Urgencia toxicológica; evaluar concentración, tiempos de exposición y función hepática. Datos del expediente: AST: 420 U/L · ALT: 465 U/L"]];
const now=Date.now();
// El contador principal ya no se congela durante cuestionarios: el tiempo de atención cuenta para la puntuación.
if(state.scene!==runtimeScene){state.scene=runtimeScene;state.order=cases.map((_,i)=>i).filter(i=>Math.floor(i/10)+1===difficulty);for(let i=state.order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[state.order[i],state.order[j]]=[state.order[j],state.order[i]];}state._hhPatientHistory={};state._hhMedicalTests={};state._hhRxDelivered={};state._hhPrescriptionScores={};state._hhRxOpen=false;state._hhRxLastClock=now;state._hhQuizDoneCase=-1;state._hhQuizResults={};state.selectedChoice=-1;state.index=0;state.score=0;state.wrong=0;state.attempted=0;state.startedAt=now;state.finishedAt=null;state.answered=false;state.panel=false;state.view='diagnosis';state.done=false;state._hhEasyUnlockedNow=false;state.end=Infinity;state._hhPatientStartedAt=now;state._hhTimeEarned=0;state._hhTimeLost=0;state._hhPatientScores={};state._hhTimeRule='asc-v1';state.prev=false;state.feedback='';}
// MedQuest · ETAPA 1 · PUNTUACIÓN ÚNICA DE JORNADA (NO DUPLICAR PUNTOS BASE).
const hhGame=runtimeScene.getGame();
const hhSyncUnifiedScore=()=>{
 const x=hhGame._hhExtra||{};
 const toPoints=v=>Number.isFinite(Number(v))?Number(v):0;
 const medical=Object.values(state._hhMedicalTests||{});
 const medicalBonus=medical.reduce((sum,m)=>sum+toPoints(m.bonus),0);
 const medicalPenalty=medical.reduce((sum,m)=>sum+toPoints(m.penalty),0);
 const recipes=Object.values(state._hhPrescriptionScores||{});
 const recipesCorrect=recipes.filter(v=>Number(v)===1).length;
 const base=Math.max(0,toPoints(state._hhTimeEarned));
 const comboBonus=Math.max(0,toPoints(x._journalComboBonus));
 const emergencyBonus=Math.max(0,toPoints(x._journalEmergencyBonus));
 const emergencyPenalty=Math.max(0,toPoints(x._journalEmergencyPenalty));
 const missionBonus=Math.max(0,toPoints(x._journalMissionBonus));
 const hintPenalty=Math.max(0,toPoints(x._journalHintPenalty));
 const total=Math.max(0,base+comboBonus+emergencyBonus+missionBonus+medicalBonus+recipesCorrect*25-medicalPenalty-hintPenalty-emergencyPenalty);
 const summary={diagnoses:Number(state.score)||0,timePoints:base,timePenalty:toPoints(state._hhTimeLost),comboBonus,emergencyBonus,emergencyPenalty,missionBonus,hintPenalty,tests:medical.reduce((sum,m)=>sum+(Array.isArray(m.done)?m.done.length:0),0),testsBonus:medicalBonus,testsPenalty:medicalPenalty,recipesCorrect,recipesWrong:recipes.length-recipesCorrect,points:total};
 state._hhUnifiedPoints=total;
 state._hhFinalBreakdown=summary;
 globals.get('Puntos').setNumber(total);
 return summary;
};
hhGame._hhUnifiedScore=hhSyncUnifiedScore;
const input=runtimeScene.getGame().getInputManager();
const quizBlocking=typeof document!=='undefined'&&!!document.getElementById('hh-interrogatorio-caso-v1');
const pressed=input.isMouseButtonPressed(0),click=pressed&&!state.prev&&!state._hhRxOpen&&!quizBlocking&&!runtimeScene._medQuestChapulin?.root;state.prev=pressed;
const mx=input.getMouseX(),my=input.getMouseY();
const hit=(name)=>{const o=get(name);return o&&mx>=o.getX()&&mx<=o.getX()+o.getWidth()&&my>=o.getY()&&my<=o.getY()+o.getHeight();};
const caseId=state.order[Math.min(state.index,state.order.length-1)];
const c=cases[caseId];
// Bloquear la escena inferior mientras la receta esta pendiente: evita clics por transparencia.
const rxOpen=!!(state.answered&&state.selectedChoice===c[4]&&!(state._hhRxDelivered||{})[caseId]&&!state.done);
state._hhRxOpen=rxOpen;
// El cronometro de la jornada no avanza mientras el jugador completa la receta.
if(rxOpen){const since=Number(state._hhRxLastClock)||now;const pausedMs=Math.max(0,now-since);state.end+=pausedMs;state.startedAt+=pausedMs;state._hhPatientStartedAt+=pausedMs;if(runtimeScene._hhTriple&&runtimeScene._hhTriple.extreme)runtimeScene._hhTriple.deadline+=pausedMs;}
state._hhRxLastClock=now;
// No cobrar tiempo por la cinemática inicial: el jugador aún no puede atender pacientes.
if(typeof document!=='undefined'&&document.getElementById('hh-cinematic-pixel-v1')){const dt=Math.max(0,now-(Number(state._hhCinematicLast)||now));state.startedAt+=dt;state._hhPatientStartedAt+=dt;}
state._hhCinematicLast=now;
if(rxOpen)state.panel=false;
runtimeScene.getGame()._clinicCases=cases;runtimeScene.getGame()._clinicCaseNarratives=runtimeScene.getGame()._clinicCaseNarratives||{};runtimeScene.getGame()._clinicCaseNarratives[caseId]=String(c[0]||'');
const patient=get('NewSprite5');
if(patient){const animation=(caseId%30)+1;if(patient.getAnimation()!==animation)patient.setAnimation(animation);if(Math.abs(patient.getWidth()-595)>0.1)patient.setWidth(595);if(Math.abs(patient.getHeight()-449)>0.1)patient.setHeight(449);}
// CRONÓMETRO ASCENDENTE: tiempo activo de atención, desde 00:00, sin fin por límite general.
const elapsed=Math.max(0,Math.floor(((state.finishedAt||now)-state.startedAt)/1000));
const formatHHTime=sec=>String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
state._hhElapsedSeconds=elapsed;
put('txt_cronometro',formatHHTime(elapsed));
const hhClock=runtimeScene.getObjects('HH_Reloj_Medico')[0];
const hhTimer=runtimeScene.getObjects('txt_cronometro')[0];
if(hhClock){
 const hhFrame=Math.max(0,11-Math.min(11,Math.floor(elapsed/30)));
 if(hhClock.getAnimation()!==hhFrame)hhClock.setAnimation(hhFrame);
 hhClock.setZOrder(100);
}
if(hhTimer){
 hhTimer.setZOrder(105);
 hhTimer.setColor(elapsed>=300?'255;94;94':elapsed>=120?'255;205;110':'111;255;191');
 hhTimer.setOpacity(255);
}
// Las emergencias y el modo extremo conservan sus límites propios; el tiempo normal nunca termina automáticamente.
// The original DIAGNOSTICAR button opens the questionnaire; original graphics stay untouched.
if(click&&hit('NewSprite2')&&!state.done){if(state.panel&&state.view==='record'){state.panel=false;}else{state.panel=true;state.view='record';}}
if(click&&hit('NewSprite3')&&!state.done){if(state.panel&&state.view==='diagnosis'){state.panel=false;}else{state.panel=true;state.view='diagnosis';}}
// SIGUIENTE PACIENTE: original upper-right button (NewSprite).
// Prevent skipping an unanswered diagnosis, but allow moving on after an answer.
if(click&&hit('NewSprite')&&!state.done){
 if(state.answered && (state.selectedChoice!==cases[state.order[state.index]][4] || (state._hhRxDelivered&&state._hhRxDelivered[state.order[state.index]]))){state.index++;state._hhPatientStartedAt=now;state.answered=false;state.selectedChoice=-1;state.panel=false;state.view='diagnosis';state.feedback='';if(state.index>=state.order.length){state.done=true;state.finishedAt=now;state.panel=true;state.feedback='JORNADA COMPLETADA.';}}
 else if(!state.panel){state.panel=true;state.feedback='Primero selecciona un diagnóstico para continuar.';}
 else {state.feedback='Responde el diagnóstico antes de pasar al siguiente paciente.';}
}
const closingClick=click&&state.panel&&mx>=970&&mx<=1030&&my>=65&&my<=110;
if(click&&!closingClick&&state.panel&&state.view==='diagnosis'&&!state.done&&(difficulty===1||state._hhQuizDoneCase===caseId)){
 if(!state.answered){
  const choices=['med_a','med_b','med_c'];const chosen=choices.findIndex(hit);
  if(chosen>=0){
   state.selectedChoice=chosen;state.answered=true;state.attempted++;
   // Cada paciente correcto empieza con 100 puntos; tras su margen de dificultad pierde 10 cada 30 s, con minimo de 20.
   // El tiempo queda fijado al responder; la receta no penaliza la rapidez del diagnóstico.
   const patientSeconds=Math.max(0,Math.floor((now-(state._hhPatientStartedAt||now))/1000));
   // Tiempo justo por dificultad: Facil 1:30, Medio 2:30, Dificil 3:30 sin penalizacion.
   const graceSeconds=[0,90,150,210][difficulty];
   const elapsedPenaltyBlocks=Math.ceil(Math.max(0,patientSeconds-graceSeconds)/30);
   const timePoints=Math.max(20,100-10*elapsedPenaltyBlocks);
   const correct=(chosen===c[4]);
   state._hhPatientScores=state._hhPatientScores||{};
   state._hhPatientScores[caseId]={seconds:patientSeconds,points:correct?timePoints:0,correct:correct};
   if(correct){state.score++;state._hhTimeEarned=(Number(state._hhTimeEarned)||0)+timePoints;state._hhTimeLost=(Number(state._hhTimeLost)||0)+(100-timePoints);state.feedback='CORRECTO';}
   else {state.wrong++;state.feedback='INCORRECTO';}
   state.view='feedback';state.panel=true;
   // El cálculo compartido actualiza Puntos con el total de todas las mecánicas.
  }
 }
}
// La pantalla final gestiona el reinicio y el regreso al menu.
// Pergamino: contiene toda la informacion del caso y evita texto sobre el paciente.
const parchment=get('ExpedientePergamino');
if(state.done)state.panel=false;
const visible=!!state.panel;
const escDown=input.isKeyPressed('Escape');
const escEdge=escDown&&!state.prevEsc;state.prevEsc=escDown;
const closeCorner=closingClick;
if((escEdge||closeCorner)&&!state.done){state.panel=false;state.prev=pressed;}
if(parchment){parchment.setPosition(263,55);parchment.setWidth(765);parchment.setHeight(615);parchment.setZOrder(18);if(state.panel)parchment.hide(false);else parchment.hide();}
if(patient){if(state.panel)patient.hide();else patient.hide(false);}
const panelVisible=!!state.panel;
// Ajuste de texto para que nunca atraviese el borde derecho del pergamino.
const wrapHH=(value,max=62)=>String(value).split('\n').map(line=>{
 const words=line.split(/\s+/);let rows=[],current='';
 for(const word of words){if(!word)continue;if(current&&(current+' '+word).length>max){rows.push(current);current=word;}else current+=(current?' ':'')+word;}
 if(current)rows.push(current);return rows.join('\n');
}).join('\n');
const layout={med_titulo:[348,103,23],med_caso:[340,163,17],med_a:[345,323,17],med_b:[345,381,17],med_c:[345,439,17],med_resultado:[340,520,15],med_progreso:[350,612,16]};
if(panelVisible&&state.view==='record'){
 put('med_titulo','EXPEDIENTE | PACIENTE '+(state.index+1));
 // El motivo de consulta se presenta una sola vez y los demás apartados
 // tienen coordenadas independientes para impedir superposiciones.
 const recordText=String(c[0]||'Sin informacion registrada');
 const vitalMatch=recordText.match(/(?:Signos(?: vitales)?|SV)\s*:\s*([^\n]+)/i);
 const vitalText=vitalMatch?vitalMatch[1].trim():'Consultar los datos disponibles del caso';
 const mainText=vitalMatch?recordText.slice(0,vitalMatch.index).trim():recordText;
 const motiveText=wrapHH('MOTIVO DE CONSULTA:\n'+mainText,76);
 const motiveLines=motiveText.split('\n').length;
 const motiveFont=motiveLines>9?12:motiveLines>7?13:15;
 put('med_caso',motiveText);
 layout.med_caso=[340,166,motiveFont];
 const motiveBottom=166+motiveLines*motiveFont*1.32;
 const sectionStart=Math.max(335,Math.min(405,motiveBottom+24));
 const discoveries=((state._hhPatientHistory||{})[caseId]||[]);
 const last=discoveries.slice(-2);
 const summarize=(item)=>item?item.section+': '+(item.section==='Prueba medica'?item.question+' — '+item.response:item.question.replace(/^¿/,'')).slice(0,95)+'…':'Sin nuevos datos documentados';
 put('med_a','INTERROGATORIO: '+discoveries.length+' / 4 BLOQUES REGISTRADOS');
 put('med_b',wrapHH('SIGNOS VITALES: '+vitalText,74));
 put('med_c',wrapHH('ÚLTIMO DATO: '+summarize(last[last.length-1]),72));
 put('med_resultado',wrapHH('DATO PREVIO: '+summarize(last.length>1?last[0]:null),72));
 layout.med_a=[345,sectionStart,14];
 layout.med_b=[345,sectionStart+46,14];
 layout.med_c=[345,sectionStart+101,13];
 layout.med_resultado=[345,sectionStart+159,13];
 put('med_progreso','ACIERTOS '+state.score+' / '+state.order.length);
 layout.med_progreso=[350,612,16];
}else if(panelVisible&&state.view==='feedback'){
 const ok=state.selectedChoice===c[4];
 put('med_titulo',ok?'DIAGNÓSTICO CORRECTO':'DIAGNÓSTICO INCORRECTO');
 put('med_caso',wrapHH('TU RESPUESTA: '+c[state.selectedChoice+1],62));
 put('med_a',wrapHH('DIAGNÓSTICO CORRECTO: '+c[c[4]+1],62));
 put('med_b',wrapHH('EXPLICACIÓN MÉDICA:\n'+c[5],66));
 const patientRun=(state._hhPatientScores||{})[caseId]||{};
  const elapsedCase=Math.max(0,Number(patientRun.seconds)||0);
  const caseClock=String(Math.floor(elapsedCase/60)).padStart(2,'0')+':'+String(elapsedCase%60).padStart(2,'0');
  put('med_c',ok?'Tiempo de atención: '+caseClock+' | Puntos base: '+(patientRun.points||0):'Tiempo: '+caseClock+' | 0 puntos base. Revisa los hallazgos antes de continuar.');
 put('med_resultado','PULSA SIGUIENTE PACIENTE PARA CONTINUAR');
 put('med_progreso','ACIERTOS '+state.score+' / '+state.order.length);
 layout.med_a=[345,260,18];layout.med_b=[345,337,16];layout.med_c=[345,505,15];layout.med_resultado=[345,560,15];
}else if(panelVisible){
 put('med_titulo','DIAGNÓSTICO | '+['FÁCIL','MEDIO','DIFÍCIL'][difficulty-1]+' | CASO '+(state.index+1));
 // Distribucion dinamica: reservar espacio real para sintomas y pregunta.
  const symptomText=wrapHH('SÍNTOMAS:\n'+c[0],58);
  const symptomLines=symptomText.split('\n').length;
  // La pregunta se ubica despues de los sintomas, nunca en la misma linea que A.
  const symptomFont=symptomLines>10?14:symptomLines>8?15:17;
  const questionY=163+symptomLines*symptomFont*1.28+18;
  const optionY=questionY+57;
  const available=590-optionY;
  const answerFont=available<150?14:available<190?15:17;
  const answerGap=Math.max(42,Math.min(63,available/3));
  put('med_caso',symptomText+'\n\n¿Cuál es el diagnóstico más probable?');
  layout.med_caso=[340,163,symptomFont];
  // Posiciones se calculan con la longitud del texto y se adaptan a casos extensos.
  const measuredQuestionY=163+(symptomLines+2)*symptomFont*1.28+17;
  const firstAnswerY=Math.max(optionY,measuredQuestionY+18);
  for(let i=0;i<3;i++){
    const id=['med_a','med_b','med_c'][i];
    put(id,wrapHH(String.fromCharCode(65+i)+') '+c[i+1],55));
    layout[id]=[345,firstAnswerY+i*answerGap,answerFont];
  }
  // Si el caso es excepcionalmente largo, reducir el texto para que todo quepa.
  if(firstAnswerY+2*answerGap>580){
    const scale=(580-163)/(firstAnswerY+2*answerGap-163);
    layout.med_caso[2]=Math.max(11,Math.floor(symptomFont*scale));
    const base=163+(symptomLines+2)*layout.med_caso[2]*1.28+34;
    for(let i=0;i<3;i++)layout[['med_a','med_b','med_c'][i]]=[345,base+i*46,14];
  }put('med_resultado','');
 put('med_progreso','ACIERTOS '+state.score+' / '+state.order.length);
}
for(const n of names){const o=get(n);if(!o)continue;if(panelVisible)o.hide(false);else o.hide();if(panelVisible){const p=layout[n];o.setPosition(p[0],p[1]);o.setCharacterSize(p[2]);o.setColor(n==='med_resultado'&&state.view==='diagnosis'&&state.answered?(state.selectedChoice===c[4]?'30;125;62':'160;47;37'):'76;40;23');o.setZOrder(22);}}
// Efectos exclusivos de las opciones A, B y C en el pergamino de diagnostico.
// El clic y la evaluacion siguen gestionados por la logica original.
const answerNames=['med_a','med_b','med_c'];
const fx=runtimeScene._answerVisualFX||(runtimeScene._answerVisualFX={});
const dtAnswer=Math.min(0.05,Math.max(0,gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
const animEnabled=(runtimeScene.getGame()._medAudio||{}).animations!==false;
for(let i=0;i<3;i++){
 const n=answerNames[i],o=get(n);
 if(!o)continue;
 const active=panelVisible&&state.view==='diagnosis'&&!state.done;
 const hovered=active&&hit(n);
 const st=fx[n]||(fx[n]={amount:0,flash:0});
 st.amount+=(Number(hovered&&animEnabled)-st.amount)*Math.min(1,dtAnswer*14);
 if(active&&state.answered&&st.lastCase!==state.index){st.lastCase=state.index;st.flash=0.5;}
 st.flash=Math.max(0,st.flash-dtAnswer);
 let color='76;40;23';
 if(active&&state.answered&&i===c[4])color='30;133;65';
 else if(active&&state.answered&&state.selectedChoice===i&&i!==c[4])color='190;48;45';
 else if(st.amount>0.08)color='160;100;21';
 o.setColor(color);
 if(active){
   const y=layout[n][1],x=layout[n][0];
   const nudge=animEnabled?Math.round(st.amount*7):0;
   o.setPosition(x+nudge,y);
   o.setCharacterSize(layout[n][2]+(animEnabled&&st.amount>0.6?1:0));
 }
}
const closeText=get('med_cerrar');if(closeText){closeText.setPosition(987,72);closeText.setZOrder(30);if(panelVisible)closeText.hide(false);else closeText.hide();}

hhSyncUnifiedScore();
}
};
gdjs.w_95pantalla_95juegoCode.userFunc0x1714c50 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95pantalla_95juegoCode.userFunc0xa1d238 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Animación ambiental: teléfono y monitor, sin alterar la lógica de consultas.
const phone=runtimeScene.getObjects("HH_Telefono_Vibracion")[0];
const ecg=runtimeScene.getObjects("HH_Monitor_Pulso")[0];
const s=runtimeScene._hhAmbient||(runtimeScene._hhAmbient={t:0,next:5.5,until:0,phoneX:phone?phone.getX():0,phoneY:phone?phone.getY():0,frame:-1});
const dt=Math.min(.05,Math.max(0,gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
const paused=Boolean(runtimeScene._hospitalPause&&runtimeScene._hospitalPause.active);
const clinic=runtimeScene.getGame()._clinic||{};
const active=!paused&&!clinic.done;
if(active)s.t+=dt;
if(phone){
 if(active&&s.t>=s.next){
   s.until=s.t+1.1;
   const difficulty=String(clinic.difficulty||'facil').toLowerCase();
   s.next=s.t+(difficulty.includes('dificil')?8:difficulty.includes('medio')?13:19);
 }
 const vibrating=active&&s.t<s.until;
 const shift=vibrating?Math.round(Math.sin(s.t*72)*2):0;
 phone.setPosition(s.phoneX+shift,s.phoneY);
 phone.setAngle(vibrating?Math.sin(s.t*72)*1.2:0);
}
if(ecg&&active){
 const index=Math.floor(s.t*8)%8;
 if(index!==s.frame){ecg.setAnimation(index);s.frame=index;}
}
};
gdjs.w_95pantalla_95juegoCode.userFunc0xb15fe0 = function GDJSInlineCode(runtimeScene) {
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
 const heading=document.createElement('h3');heading.textContent='Logros ('+hh.achievements.length+'/'+hhDefs.length+')';inner.appendChild(heading);
 for(const [id,label,desc] of hhDefs){const unlocked=hh.achievements.includes(id);const item=document.createElement('div');item.style.cssText='border-top:1px solid #657782;padding:10px 0;opacity:'+(unlocked?'1':'.6');item.textContent=(unlocked?'🏆 ':'🔒 ')+label+' — '+desc;inner.appendChild(item);}
 p.appendChild(inner);p.addEventListener('click',e=>{if(e.target===p)p.remove();});document.body.appendChild(p);
}

if(typeof document!=='undefined'){const b=document.getElementById('hh-stats-button');if(b)b.remove();const p=document.getElementById('hh-stats-panel');if(p)p.remove();}
const clinic=hospitalGame._clinic;
if(clinic){
 if(clinic._hhTrackingScene!==runtimeScene){clinic._hhTrackingScene=runtimeScene;clinic._hhTrackedAttempts=0;clinic._hhTrackedScore=0;clinic._hhJournalCounted=false;clinic._hhJournalWrongStart=hh.wrong;}
 const attempts=Number(clinic.attempted)||0,score=Number(clinic.score)||0;
 if(attempts<clinic._hhTrackedAttempts){clinic._hhTrackedAttempts=0;clinic._hhTrackedScore=0;clinic._hhJournalCounted=false;clinic._hhJournalWrongStart=hh.wrong;}
 const added=Math.max(0,attempts-clinic._hhTrackedAttempts),correct=Math.max(0,score-clinic._hhTrackedScore);
 if(added){hh.patients+=added;hh.correct+=Math.min(added,correct);hh.wrong+=Math.max(0,added-correct);hh.streak=correct===added?hh.streak+correct:0;hh.bestStreak=Math.max(hh.bestStreak,hh.streak);clinic._hhTrackedAttempts=attempts;clinic._hhTrackedScore=score;hhCheck();}
 if(clinic.done&&!clinic._hhJournalCounted){clinic._hhJournalCounted=true;hh.journals++;if(attempts>0&&hh.wrong===clinic._hhJournalWrongStart)hh.perfectJournals++;hhCheck();}
}
};
gdjs.w_95pantalla_95juegoCode.userFunc0xef1720 = function GDJSInlineCode(runtimeScene) {
const HH_CASES=[["Fiebre, tos productiva y dolor toracico al respirar.","Neumonia","Asma","Migraña",0,"La fiebre, tos y dolor pleuritico sugieren neumonia."],["Sed intensa, poliuria y glucosa capilar elevada.","Hipoglucemia","Diabetes mellitus","Gastritis",1,"La hiperglucemia con poliuria y polidipsia sugiere diabetes."],["Dolor abdominal que migra a fosa iliaca derecha.","Apendicitis","Colecistitis","Otitis",0,"El dolor migratorio a fosa iliaca derecha orienta a apendicitis."],["Disnea, sibilancias y antecedente de alergias.","Infarto","Neumonia","Crisis asmatica",2,"Las sibilancias y la disnea sugieren broncoespasmo."],["Cefalea intensa, fotofobia y rigidez de nuca.","Meningitis","Sinusitis","Anemia",0,"Rigidez de nuca con cefalea y fotofobia requiere evaluacion urgente."],["Dolor opresivo en pecho irradiado a brazo izquierdo.","Reflujo","Sindrome coronario agudo","Bronquitis",1,"Dolor opresivo irradiado requiere descartar isquemia cardiaca."],["Disuria, urgencia urinaria y aumento de frecuencia.","Gripe","Gastroenteritis","Infeccion urinaria",2,"Disuria y polaquiuria sugieren infeccion urinaria."],["Fatiga, palidez y hemoglobina baja.","Anemia","Apendicitis","Asma",0,"La hemoglobina baja con palidez orienta a anemia."],["Dolor en cuadrante superior derecho tras comer grasas.","Migraña","Colico biliar","Faringitis",1,"Dolor postprandial en hipocondrio derecho sugiere causa biliar."],["Vomitos, diarrea acuosa y dolor abdominal difuso.","Neumonia","Hipertension","Gastroenteritis",2,"La diarrea aguda con vomitos sugiere gastroenteritis."],["Fiebre, dolor lumbar y punopercusion renal positiva.","Pielonefritis","Cistitis simple","Migraña",0,"Fiebre y dolor en flanco sugieren infeccion renal."],["Temblor, sudoracion y glucemia de 52 mg/dL.","Hiperglucemia","Hipoglucemia","Apendicitis",1,"La glucosa baja y sintomas autonomicos indican hipoglucemia."],["Dolor de garganta, fiebre y exudado amigdalino.","Otitis","Asma","Faringoamigdalitis",2,"La inflamacion amigdalina con exudado orienta a faringoamigdalitis."],["Debilidad facial repentina y dificultad para hablar.","Evento vascular cerebral","Migraña simple","Sinusitis",0,"Los deficits neurologicos subitos son emergencia."],["Tos de varias semanas, perdida de peso y sudores nocturnos.","Rinitis","Tuberculosis","Cistitis",1,"Tos cronica y sintomas constitucionales requieren descartar tuberculosis."]];
// MedQuest - ampliacion no invasiva: no reemplaza eventos, escenas ni recursos.
(function(){
const game=runtimeScene.getGame(), st=game._clinic;
if(!st || typeof document==='undefined')return;
const key='hospitalH_extra_v2';
if(!game._hhExtra){let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch(e){}
 game._hhExtra=Object.assign({reputation:50,points:0,bestCombo:0,emergencies:0,emergencyWins:0,hints:0,history:[],missionsDone:0,challenge:false},saved);
}
const x=game._hhExtra;
const save=()=>{try{localStorage.setItem(key,JSON.stringify(x,(k,v)=>k[0]==='_'?undefined:v))}catch(e){}};
const safe=s=>String(s==null?'':s);
const play=()=>{try{const audio=game._medAudio;if(audio&&audio.sound===false)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ctx=game._hhToneCtx||(game._hhToneCtx=new C());if(ctx.state==='suspended')ctx.resume();[660,880,1100].forEach((hz,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.095;o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055*((audio&&audio.volume||60)/100),t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.15)})}catch(e){}};
const showToast=msg=>{let n=document.getElementById('hh-extra-toast');if(!n){n=document.createElement('div');n.id='hh-extra-toast';n.style.cssText='position:fixed;top:12%;left:50%;transform:translateX(-50%);z-index:2147483643;background:#243c47;color:#fff2d0;border:2px solid #d4b67c;padding:12px 18px;border-radius:0;font:bold 15px monospace;pointer-events:none;text-align:center;max-width:80vw';document.body.appendChild(n)}n.textContent=msg;n.dataset.until=String(Date.now()+2600)};
const esc=s=>safe(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sceneNew=x._scene!==runtimeScene;
if(sceneNew){x._scene=runtimeScene;x._lastAttempt=0;x._lastScore=0;x._lastIndex=-1;x._start=Date.now();x._emergency=false;x._emergencyDone=false;x._hintUsed=false;x._lastAnswer=false;x._finalShown=false;x._missionBase={patients:0,correct:0,emergencyWins:x.emergencyWins};x._journalPatients=0;x._journalCorrect=0;x._journalErrors=0;x._journalBonus=0;x._journalHints=0;x._journalMissions=[];x._journalComboBonus=0;x._journalEmergencyBonus=0;x._journalEmergencyPenalty=0;x._journalHintPenalty=0;x._journalMissionBonus=0;for(const id of ['hh-extra-panel','hh-extra-hud','hh-extra-toast']){const e=document.getElementById(id);if(e)e.remove();}}
const idx=Number(st.index)||0;
if(idx!==x._lastIndex){x._lastIndex=idx;x._start=Date.now();const caseIdForEmergency=Array.isArray(st.order)?st.order[idx]:idx;
 const urgentCases=[0,2,3,5,6,7,9,11,12,13,16,18,19,20,21,22,23,24,29];
 x._emergency=(idx>0&&urgentCases.includes(caseIdForEmergency)&&Math.random()<.42);x._emergencyDone=false;x._emergencyExpired=false;x._patientCritical=false;x._hintUsed=false;x._lastAnswer=false;if(x._emergency)showToast('🚨 ¡EMERGENCIA! Responde en 20 segundos para ganar reputación');}
// Emergencia crítica: penalización única al vencer los 20 segundos.
if(x._emergency&&!x._emergencyDone&&!st.answered&&Date.now()-x._start>=20000){
 x._emergencyDone=true;
 x._emergencyExpired=true;
 x.emergencies++;
 x.emergencyFailures=(Number(x.emergencyFailures)||0)+1;
 x.reputation=Math.max(0,x.reputation-12);
 x.points=Math.max(0,x.points-75);x._journalEmergencyPenalty=(Number(x._journalEmergencyPenalty)||0)+75;
 x._combo=0;
 x._patientCritical=true;
 showToast('🚨 EMERGENCIA NO ATENDIDA · Paciente crítico · -12 reputación · -75 puntos');
 save();
}
const attempts=Number(st.attempted)||0,score=Number(st.score)||0;
if(attempts>x._lastAttempt){const correct=score>x._lastScore;const combo=correct?((x._combo||0)+1):0;x._combo=combo;x.bestCombo=Math.max(x.bestCombo,combo);const multiplier=x.challenge?1:Math.min(5,1+Math.floor(combo/3));const caseNumForScore=Array.isArray(st.order)?st.order[idx]:idx;const awarded=Number((st._hhPatientScores||{})[caseNumForScore]?.points)||(correct?100:0);const bonus=correct?awarded*multiplier:0;x.points+=bonus;x._journalComboBonus=(Number(x._journalComboBonus)||0)+(correct?awarded*(multiplier-1):0);x.reputation=Math.max(0,Math.min(100,x.reputation+(correct?3:-6)));
 x._journalPatients++;if(correct)x._journalCorrect++;else x._journalErrors++;x._journalBonus+=bonus;
 let emergencyBonus=0;if(x._emergency&&!x._emergencyDone){x.emergencies++;x._emergencyDone=true;if(correct&&Date.now()-x._start<=20000){x.emergencyWins++;emergencyBonus=150;x.points+=emergencyBonus;x._journalBonus+=emergencyBonus;x._journalEmergencyBonus=(Number(x._journalEmergencyBonus)||0)+emergencyBonus;x.reputation=Math.min(100,x.reputation+5)}}
 const caseNum=Array.isArray(st.order)?st.order[idx]:idx;
 const entry=(game._clinicCases||[])[caseNum]||[];
 x.history.unshift({date:new Date().toLocaleString(),symptoms:entry[0]||'Caso clínico',diagnosis:entry[Number(st.selectedChoice)+1]||'Sin registrar',expected:entry[Number(entry[4])+1]||'',correct,emergency:x._emergency,emergencyExpired:!!x._emergencyExpired,challenge:x.challenge,points:bonus+emergencyBonus});x.history=x.history.slice(0,100);
 showToast((correct?'😊 ¡Correcto!':'😟 Diagnóstico incorrecto')+' · Combo x'+multiplier+' · +'+(bonus+emergencyBonus)+' puntos');
 x._lastAttempt=attempts;x._lastScore=score;save();
}
if(st.done&&!x._finalShown){x._finalShown=true;const total=x._journalPatients,accuracy=total?Math.round(x._journalCorrect/total*100):0;const grade=accuracy>=95?'S':accuracy>=85?'A':accuracy>=70?'B':accuracy>=50?'C':'D';x._grade=grade;
 const missions=[['Atender 5 pacientes',total>=5],['Acertar 4 diagnósticos',x._journalCorrect>=4],['Terminar sin errores',total>0&&x._journalErrors===0]];x._journalMissions=missions;x.missionsDone+=missions.filter(m=>m[1]).length;const missionAward=missions.filter(m=>m[1]).length*200;x.points+=missionAward;x._journalMissionBonus=(Number(x._journalMissionBonus)||0)+missionAward;save();showToast('🏅 Jornada '+grade+' · '+missions.filter(m=>m[1]).length+'/3 misiones completadas');}
if(typeof game._hhUnifiedScore==='function')game._hhUnifiedScore();
const jornadaPoints=Number(st._hhUnifiedPoints)||0;
let hud=document.getElementById('hh-extra-hud');
if(!hud){
 hud=document.createElement('button');hud.id='hh-extra-hud';hud.type='button';hud.textContent='★ ESTADÍSTICAS';
 hud.style.cssText='position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483638;background:#d7ad60;color:#243340;border:3px solid #503923;box-shadow:inset 0 0 0 2px #ffdf94,0 4px 0 #30261e;padding:9px 18px;font:bold 14px monospace;letter-spacing:.4px;cursor:pointer;max-width:90vw';
 document.body.appendChild(hud);
}
hud.onclick=openPanel;
const multi=x.challenge?1:Math.min(5,1+Math.floor((x._combo||0)/3));const elapsed=Math.floor((Date.now()-x._start)/1000);
hud.textContent=x._patientCritical&&!st.answered?'🚨 PACIENTE CRÍTICO · ESTADÍSTICAS':x._emergency&&!st.answered?'🚨 EMERGENCIA '+Math.max(0,20-elapsed)+'s · ESTADÍSTICAS':x.challenge?'⚔ DESAFÍO · ESTADÍSTICAS':'★ ESTADÍSTICAS · '+jornadaPoints+' PTS';
hud.style.display=st.panel?'none':'block';
const toast=document.getElementById('hh-extra-toast');if(toast&&Date.now()>Number(toast.dataset.until||0))toast.remove();
function openPanel(){
 let old=document.getElementById('hh-extra-panel');if(old){old.remove();return;}
 const overlay=document.createElement('div');overlay.id='hh-extra-panel';
 overlay.style.cssText='position:fixed;inset:0;z-index:2147483644;background:rgba(5,12,20,.85);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;color:#f8e9c7;font:14px monospace';
 const box=document.createElement('div');box.style.cssText='width:min(780px,96vw);max-height:88vh;overflow:auto;box-sizing:border-box;background:#203543;border:5px solid #caa15b;box-shadow:inset 0 0 0 3px #4d7180,inset 0 0 0 7px #142633,0 9px 0 #0d1922;padding:24px 20px';overlay.appendChild(box);
 const header=document.createElement('div');header.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;border-bottom:3px solid #a88a56;padding-bottom:12px;margin-bottom:12px';box.appendChild(header);
 const h=document.createElement('h2');h.textContent='✚ MedQuest · PANEL MÉDICO';h.style.cssText='font:bold clamp(17px,3vw,25px) monospace;margin:0;color:#ffe2a0';header.appendChild(h);
 const button=(label,fn,parent=box)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='background:#d7ad60;color:#26333a;border:3px solid #513b27;box-shadow:inset 0 0 0 2px #ffe0a0,0 3px 0 #101c25;padding:10px 12px;margin:5px 6px 5px 0;cursor:pointer;font:bold 13px monospace';b.onclick=fn;parent.appendChild(b);return b};
 button('✕ CERRAR',()=>overlay.remove(),header);
 const stats=document.createElement('div');stats.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:14px 0';box.appendChild(stats);
 for(const [label,value] of [['★ PUNTOS',Number(st._hhUnifiedPoints)||0],['⚡ COMBO',x._combo||0],['♥ REPUTACIÓN',x.reputation+'/100'],['🚨 EMERGENCIAS',x.emergencyWins+'/'+x.emergencies]]){const tile=document.createElement('div');tile.style.cssText='background:#132733;border:2px solid #5b7884;padding:12px;color:#ffe2a0';tile.textContent=label+'\n'+value;tile.style.whiteSpace='pre-line';stats.appendChild(tile)}
 const controls=document.createElement('div');controls.style.margin='12px 0';box.appendChild(controls);
 button('💡 PISTA (-50 PTS)',()=>{if(x.challenge){showToast('Modo desafío: pistas desactivadas');return;}if(st.done||st.answered){showToast('La pista solo está disponible antes de responder');return;}if(x._hintUsed){showToast('Ya utilizaste una pista en este caso');return;}if((Number(st._hhUnifiedPoints)||0)<50){showToast('Necesitas 50 puntos para una pista');return;}const ci=st.order?.[st.index];const c=game._clinicCases?.[ci];const correct=Number(c?.[4]);if(![0,1,2].includes(correct))return;const wrong=[0,1,2].find(i=>i!==correct);x.points=Math.max(0,x.points-50);x.hints++;x._journalHints++;x._journalHintPenalty=(Number(x._journalHintPenalty)||0)+50;x._hintUsed=true;if(typeof game._hhUnifiedScore==='function')game._hhUnifiedScore();save();overlay.remove();showToast('💡 Descarta la opción '+String.fromCharCode(65+wrong)+' · −50 puntos');},controls);
 button(x.challenge?'⚔ DESACTIVAR DESAFÍO':'⚔ ACTIVAR DESAFÍO',()=>{if(st.done||Number(st.attempted)>0){showToast('Cambia el modo antes del primer diagnóstico');return;}x.challenge=!x.challenge;save();overlay.remove();showToast(x.challenge?'Modo desafío activado':'Modo desafío desactivado');},controls);
 const section=t=>{const e=document.createElement('h3');e.textContent=t;e.style.cssText='color:#ffdc91;border-bottom:2px solid #68818b;padding-bottom:7px;margin:20px 0 12px;font:bold 17px monospace';box.appendChild(e)};
 section('MISIONES DE LA JORNADA · +200 PTS');
 const missions=[['Atender pacientes',x._journalPatients,5],['Diagnósticos correctos',x._journalCorrect,4],['Terminar sin errores',st.done&&x._journalPatients>0&&x._journalErrors===0?1:0,1]];
 for(const [label,current,goal] of missions){const d=document.createElement('div');d.style.margin='12px 0';const text=document.createElement('div');text.textContent=(current>=goal?'✓ ':'□ ')+label+'  '+current+'/'+goal;text.style.marginBottom='5px';d.appendChild(text);const track=document.createElement('div');track.style.cssText='height:12px;background:#0b1c27;border:2px solid #67818d';const fill=document.createElement('div');fill.style.cssText='height:100%;width:'+Math.min(100,100*current/goal)+'%;background:#d8ae61';track.appendChild(fill);d.appendChild(track);box.appendChild(d)}
 const precision=x._journalPatients?Math.round(100*x._journalCorrect/x._journalPatients):0;
 const grade=st.done?(x._grade||'D'):'PENDIENTE';
 section('EVALUACIÓN FINAL');const result=document.createElement('div');result.style.cssText='background:#132733;border:2px solid #68818b;padding:12px';result.textContent='RANGO: '+grade+'   |   PRECISIÓN: '+precision+'%   |   ACIERTOS: '+x._journalCorrect+'/'+x._journalPatients;box.appendChild(result);
 section('HISTORIAL DE DIAGNÓSTICOS');
 if(!x.history.length){const d=document.createElement('p');d.textContent='Aún no hay diagnósticos registrados.';box.appendChild(d)}
 for(const entry of x.history.slice(0,100)){const d=document.createElement('div');d.style.cssText='border:2px solid #58727d;background:#162b36;padding:11px;margin:8px 0;line-height:1.6';d.textContent=(entry.correct?'✓ CORRECTO':'✕ INCORRECTO')+'  ·  '+(entry.date||'')+'\n'+(entry.symptoms||'')+'\nRespuesta: '+(entry.diagnosis||'Sin registrar')+(entry.correct?'':' · Correcta: '+(entry.expected||'No disponible'))+(entry.emergencyExpired?' · 🚨 Emergencia no atendida':entry.emergency?' · 🚨 EMERGENCIA':'');d.style.whiteSpace='pre-line';box.appendChild(d)}
 overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.remove()});document.body.appendChild(overlay);
}
})();
};
gdjs.w_95pantalla_95juegoCode.userFunc0xfb2320 = function GDJSInlineCode(runtimeScene) {
// MedQuest · ETAPA 4 · Herramientas medicas basadas en los expedientes reales.
// Los resultados se muestran solo cuando aparecen literalmente en el banco de 30 casos.
(function(){
 if(typeof document==='undefined')return;
 const game=runtimeScene.getGame(), st=game._clinic, rootId='hh-medical-extension';
 const stale=document.getElementById(rootId);
 if(!st||st.scene!==runtimeScene){if(stale)stale.remove();return;}
 if(st.done){
   if(!runtimeScene._hhStage4ShiftRecorded){
     runtimeScene._hhStage4ShiftRecorded=true;
     const key='hospital_h_medical_extension_v1';
     let old=game._hhMedical;
     if(!old){try{old=JSON.parse(localStorage.getItem(key)||'null')}catch(_e){};old=old||{xp:0,level:1,history:[],shifts:0};}
     old.shifts=(Number(old.shifts)||0)+1;game._hhMedical=old;
     try{localStorage.setItem(key,JSON.stringify(old))}catch(_e){}
   }
   if(stale)stale.remove();return;
 }
 if(!game._hhClinicalFacts)game._hhClinicalFacts=[{"name":"Luis Fernando Rentería","symptoms":"«Anoche me empezó aquí, en el ombligo. Ya no puedo ni caminar derecho y mi mamá dice que estoy caliente. No he querido comer.»","record":{"Paciente":"Luis Fernando Rentería, 19 años, estudiante de bachillerato. Consulta en el consultorio escolar a las 07:40, acompañado de su madre.","Motivo de consulta":"«Anoche me empezó aquí, en el ombligo. Ya no puedo ni caminar derecho y mi mamá dice que estoy caliente. No he querido comer.»","Expediente":"TA 118/74 mmHg · FC 104 lpm · FR 22 rpm · T 38.2 °C · SpO₂ 97 %. Sin cirugías previas. No toma medicamentos. Última comida: la cena de ayer, que toleró bien."},"diagnosis":"Apendicitis aguda","plan":"Valoración quirúrgica urgente; ayuno, líquidos IV y analgesia bajo supervisión","medication":"Analgesia y antibióticos perioperatorios","clinicalNote":"No se resuelve con receta domiciliaria; requiere valoración quirúrgica urgente.","urgent":true},{"name":"Martha Cecilia González","symptoms":"«Tres meses con mucha sed y orino a cada rato, sobre todo en la noche. Bajé de peso sin hacer dieta y traigo comezón aquí en la ingle. A veces veo borroso.»","record":{"Paciente":"Martha Cecilia González, 47 años, comerciante. Consulta en el turno matutino.","Motivo de consulta":"«Tres meses con mucha sed y orino a cada rato, sobre todo en la noche. Bajé de peso sin hacer dieta y traigo comezón aquí en la ingle. A veces veo borroso.»","Expediente":"TA 138/86 mmHg · FC 88 lpm · FR 18 rpm · T 36.6 °C · Peso 78 kg, talla 1.58 m (IMC 31.2). Manchas aterciopeladas oscuras en cuello y axilas. Madre con diabetes tipo 2. Glucosa capilar del expediente: 268 mg/dL."},"diagnosis":"Diabetes mellitus tipo 2","plan":"Confirmar hiperglucemia y evaluar función renal antes de elegir tratamiento antidiabético","medication":"Metformina, si está indicada","clinicalNote":"Confirmar diabetes y evaluar función renal, contraindicaciones y posibles síntomas de descompensación.","urgent":false},{"name":"Rogelio Sandoval","symptoms":"«Cuatro días con tos y fiebre. Anoche sentí que me falta el aire. Me duele aquí, del lado derecho, cuando respiro hondo.»","record":{"Paciente":"Rogelio Sandoval, 63 años, jubilado. Diabetes tipo 2 e hipertensión en tratamiento.","Motivo de consulta":"«Cuatro días con tos y fiebre. Anoche sentí que me falta el aire. Me duele aquí, del lado derecho, cuando respiro hondo.»","Expediente":"T 38.4 °C · FC 104 lpm · FR 26 rpm · TA 128/78 mmHg · SpO₂ 92 % al aire ambiente. Fumador de una cajetilla diaria por 30 años. Glucemia 180 mg/dL. A la auscultación, crepitantes en base derecha."},"diagnosis":"Neumonía adquirida en la comunidad","plan":"Evaluar gravedad, oxigenación y necesidad de antibiótico para neumonía","medication":"Antibiótico apropiado para neumonía bacteriana","clinicalNote":"Elegir según gravedad, comorbilidades, alergias y recomendaciones locales; no todas las neumonías son iguales.","urgent":true},{"name":"Ana Karen Tapia","symptoms":"«Desde anteayer me arde al orinar y veo la orina rosada. Anoche me subió la fiebre y me duele la espalda baja, de este lado.»","record":{"Paciente":"Ana Karen Tapia, 24 años, docente de primaria.","Motivo de consulta":"«Desde anteayer me arde al orinar y veo la orina rosada. Anoche me subió la fiebre y me duele la espalda baja, de este lado.»","Expediente":"T 39.0 °C · FC 112 lpm · FR 20 rpm · TA 106/66 mmHg · SpO₂ 98 %. Vida sexual activa, prueba de embarazo negativa. Última menstruación hace dos semanas."},"diagnosis":"Pielonefritis aguda","plan":"Urocultivo y antibiótico dirigido según gravedad, alergias y función renal","medication":"Antibiótico sistémico para infección urinaria alta","clinicalNote":"Tomar urocultivo y ajustar según susceptibilidad, embarazo, función renal y gravedad.","urgent":true},{"name":"Sofía Martínez","symptoms":"«Desde hace años me dan estos dolores. Hoy primero vi una lucecita que me tapaba la mitad de la vista y a los 20 minutos empezó el dolor de un solo lado. La luz y el ruido me matan y vomité en el baño.»","record":{"Paciente":"Sofía Martínez, 21 años, estudiante de medicina.","Motivo de consulta":"«Desde hace años me dan estos dolores. Hoy primero vi una lucecita que me tapaba la mitad de la vista y a los 20 minutos empezó el dolor de un solo lado. La luz y el ruido me matan y vomité en el baño.»","Expediente":"TA 112/70 mmHg · FC 76 lpm · T 36.7 °C · FR 16 rpm. Sin déficit neurológico. Madre con migraña. Consume analgésicos ocho días al mes."},"diagnosis":"Migraña con aura","plan":"Tratamiento agudo de migraña y evaluación de signos de alarma","medication":"Antiinflamatorio o triptán, cuando sea apropiado","clinicalNote":"Descartar signos neurológicos de alarma y contraindicaciones cardiovasculares.","urgent":false},{"name":"Axel Zúñiga","symptoms":"«Desde hace tres noches me despierto con el pecho silbando y tos seca. Hoy no pude subir las escaleras de la escuela. Me pasa más cuando hay polvo o cuando corremos en educación física.»","record":{"Paciente":"Axel Zúñiga, 16 años, estudiante de bachillerato. Acude acompañado de su madre.","Motivo de consulta":"«Desde hace tres noches me despierto con el pecho silbando y tos seca. Hoy no pude subir las escaleras de la escuela. Me pasa más cuando hay polvo o cuando corremos en educación física.»","Expediente":"T 36.8 °C · FC 110 lpm · FR 30 rpm · SpO₂ 91 % al aire · TA 108/68 mmHg. Espiración prolongada con sibilancias bilaterales, tiraje subcostal leve, habla en frases cortas. Antecedente de rinitis alérgica; hermano con asma. Sin fiebre ni expectoración."},"diagnosis":"Crisis asmática","plan":"Broncodilatador inhalado de rescate y valorar oxígeno y corticoide según gravedad","medication":"Salbutamol inhalado; corticoide sistémico si está indicado","clinicalNote":"La dificultad respiratoria intensa exige atención urgente y reevaluación de respuesta.","urgent":true},{"name":"Rosario Beltrán","symptoms":"«Anoche cené tacos de carnitas y a las tres horas me empezó este dolor aquí, arriba del estómago, del lado derecho. Se me va hacia el omóplato. Vomité dos veces y amanecí caliente.»","record":{"Paciente":"Rosario Beltrán, 42 años, cocinera. Obesidad (IMC 33), dos embarazos, sin cirugías.","Motivo de consulta":"«Anoche cené tacos de carnitas y a las tres horas me empezó este dolor aquí, arriba del estómago, del lado derecho. Se me va hacia el omóplato. Vomité dos veces y amanecí caliente.»","Expediente":"T 38.3 °C · FC 102 lpm · FR 20 rpm · TA 132/84 mmHg · SpO₂ 97 %. Ictericia ausente. Orina de color normal. Dolor a la palpación profunda del hipocondrio derecho con defensa muscular localizada. Episodios previos de dolor similar que cedían en una hora."},"diagnosis":"Colecistitis aguda","plan":"Valoración hospitalaria y quirúrgica; analgesia y antibiótico según evaluación","medication":"Analgesia y antibiótico hospitalario cuando esté indicado","clinicalNote":"Evaluación quirúrgica; no sustituir por antiácidos o laxantes.","urgent":true},{"name":"Héctor Villalobos","symptoms":"«Hace una hora, cuando estaba sentado viendo la tele, me empezó esto: siento una piedra aquí en el pecho. Me suda la frente y me duele el brazo izquierdo. No se me ha quitado.»","record":{"Paciente":"Héctor Villalobos, 58 años, chofer. Diabetes tipo 2, hipertensión y tabaquismo de 25 años. No acude a control desde hace un año.","Motivo de consulta":"«Hace una hora, cuando estaba sentado viendo la tele, me empezó esto: siento una piedra aquí en el pecho. Me suda la frente y me duele el brazo izquierdo. No se me ha quitado.»","Expediente":"FC 98 lpm · FR 22 rpm · TA 148/92 mmHg · T 36.5 °C · SpO₂ 95 %. Piel fría y sudorosa, ansioso. Glucemia 210 mg/dL. Sin dolor a la palpación torácica."},"diagnosis":"Síndrome coronario agudo con elevación del ST","plan":"Activar protocolo de infarto y reperfusión urgente en hospital","medication":"Antiagregantes y anticoagulación según protocolo hospitalario","clinicalNote":"La prioridad es reperfusión urgente; valorar contraindicaciones y monitorizar.","urgent":true},{"name":"Daniela Ochoa","symptoms":"«Tengo meses de cansancio; subo las escaleras y me falta el aire. Me mareo cuando me levanto rápido. Mi mamá dice que estoy pálida y traigo antojo de comer hielo todo el día. Se me cae mucho el pelo.»","record":{"Paciente":"Daniela Ochoa, 34 años, madre de dos hijos. Sin enfermedades crónicas conocidas.","Motivo de consulta":"«Tengo meses de cansancio; subo las escaleras y me falta el aire. Me mareo cuando me levanto rápido. Mi mamá dice que estoy pálida y traigo antojo de comer hielo todo el día. Se me cae mucho el pelo.»","Expediente":"TA 100/62 mmHg · FC 104 lpm · FR 20 rpm · T 36.5 °C · SpO₂ 98 %. Palidez conjuntival y de pliegues palmares. Uñas cóncavas y quebradizas, queilitis angular. Menstruaciones de siete días con coágulos. Hemoglobina del expediente: 8.4 g/dL con plaquetas normales."},"diagnosis":"Anemia ferropénica","plan":"Confirmar causa de deficiencia de hierro y reponer hierro según tolerancia y seguimiento","medication":"Hierro oral o intravenoso según evaluación","clinicalNote":"Investigar la causa de la pérdida o deficiencia de hierro antes de atribuirla solo a la dieta.","urgent":false},{"name":"Erick Medina","symptoms":"«Hace cuatro días me levanté con fiebre de casi 40 y me duele todo el cuerpo. Me arden los ojos cuando los muevo y me salieron ronchitas aquí en el pecho. Hoy ya me bajó la fiebre pero me duele la panza y no aguanto nada en el estómago.»","record":{"Paciente":"Erick Medina, 29 años, albañil. Vive en la periferia de Tepic, Nayarit. Temporada de lluvias.","Motivo de consulta":"«Hace cuatro días me levanté con fiebre de casi 40 y me duele todo el cuerpo. Me arden los ojos cuando los muevo y me salieron ronchitas aquí en el pecho. Hoy ya me bajó la fiebre pero me duele la panza y no aguanto nada en el estómago.»","Expediente":"T 37.4 °C (bajó de 39.5 °C de los días previos) · FC 96 lpm · FR 20 rpm · TA 108/70 mmHg · SpO₂ 97 %. Exantema macular en tórax, petequias en extremidades inferiores, prueba del lazo positiva. Dolor a la palpación abdominal difusa, hepatomegalia de 2 cm. Criadero de mosquitos en el patio."},"diagnosis":"Dengue con signos de alarma","plan":"Ingreso y vigilancia estrecha por signos de alarma; líquidos cuidadosamente ajustados","medication":"Paracetamol si es apropiado para fiebre o dolor","clinicalNote":"Dengue con signos de alarma requiere vigilancia hospitalaria; evitar aspirina e ibuprofeno.","urgent":true},{"name":"Gloria Andrade","symptoms":"«Llevo tres semanas con las piernas hinchadas y la orina sale con espuma. Estoy más cansada que antes y la presión me ha salido alta en la farmacia.»","record":{"Paciente":"Gloria Andrade, 61 años, comerciante. Caso 11 · Nivel 3 (avanzado).","Antecedentes":"Diabetes mellitus tipo 2 de 14 años de evolución, hipertensión arterial de 10 años. Tratamiento actual: metformina 850 mg cada 12 h, glibenclamida 5 mg cada 24 h y losartán 50 mg cada 24 h, que toma de forma irregular. Tabaquismo activo de 20 cigarrillos al día. Retinopatía diabética no proliferativa documentada hace dos años.","Motivo de consulta":"«Llevo tres semanas con las piernas hinchadas y la orina sale con espuma. Estoy más cansada que antes y la presión me ha salido alta en la farmacia.»","Exploración":"TA 158/94 mmHg · FC 82 lpm · FR 18 rpm · T 36.4 °C · SpO₂ 97 %. Edema bimaleolar con fóvea hasta tercio medio de la pierna. Peso actual 84 kg, hace un mes 80 kg. Fondo de ojo: microaneurismas y exudados duros. Pulsos pedios presentes, sin soplos abdominales. Sin datos de sobrecarga pulmonar.","Laboratorio":"Glucosa 186 mg/dL (70–110) · HbA1c 8.9 % (<7.0) · Creatinina 1.8 mg/dL (0.6–1.1) · Urea 62 mg/dL (15–40) · TFGe 34 mL/min/1.73 m² (>90) · Potasio 4.9 mEq/L (3.5–5.1) · Sodio 136 mEq/L (135–145) · Bicarbonato 21 mEq/L (22–26) · Hemoglobina 10.4 g/dL (12–16) · Albúmina 3.4 g/dL (3.5–5.0) · LDL 142 mg/dL (<100) · Relación albúmina/creatinina en orina 850 mg/g (<30) · Sedimento urinario sin hematuria ni leucocitos."},"diagnosis":"Nefropatía diabética con enfermedad renal crónica G3b A3","plan":"Manejo renal y cardiovascular con control de potasio, función renal y albuminuria","medication":"Tratamiento renoprotector individualizado","clinicalNote":"Valorar inhibidores SGLT2 y bloqueo del sistema renina-angiotensina según potasio y filtrado.","urgent":false},{"name":"Jonathan Ruiz","symptoms":"«Tengo tres días con gripa y dejé de ponerme la insulina porque no comía. Ahora tengo mucha sed, orino cada rato, me duele la panza y respiro raro. Mi novia dice que huelo a manzana.»","record":{"Paciente":"Jonathan Ruiz, 22 años, estudiante de ingeniería. Caso 12 · Nivel 3 (crítico).","Antecedentes":"Diabetes mellitus tipo 1 diagnosticada a los 13 años. Tratamiento: insulina glargina 22 UI cada 24 h y aspartato 8 UI con cada comida. Suspendió ambas dosis hace tres días por un cuadro gripal y fiebre, porque «no estaba comiendo». Sin ingresos previos por descompensación. Consumo ocasional de alcohol.","Motivo de consulta":"«Tengo tres días con gripa y dejé de ponerme la insulina porque no comía. Ahora tengo mucha sed, orino cada rato, me duele la panza y respiro raro. Mi novia dice que huelo a manzana.»","Exploración":"TA 102/64 mmHg · FC 118 lpm · FR 28 rpm con respiración de Kussmaul · T 37.9 °C · SpO₂ 98 % · Peso 68 kg (habitual 72 kg). Mucosas secas, llenado capilar de 3 segundos, aliento cetónico, abdomen con dolor difuso sin defensa, sensorio alerta pero somnoliento.","Laboratorio":"Glucosa 512 mg/dL (70–110) · pH 7.12 (7.35–7.45) · Bicarbonato 8 mEq/L (22–26) · pCO₂ 22 mmHg (35–45) · Anión gap 24 mEq/L (8–12) · Cetonas en sangre 5.8 mmol/L (<0.6) · Potasio 3.2 mEq/L (3.5–5.1) · Sodio 132 mEq/L (135–145) · Cloro 100 mEq/L (98–107) · Creatinina 1.3 mg/dL (0.7–1.2) · Osmolalidad 296 mOsm/kg (275–295) · Leucocitos 14 200/µL (4500–11 000) · HbA1c 12.4 % (<7.0)."},"diagnosis":"Cetoacidosis diabética desencadenada por infección y omisión de insulina","plan":"Manejo hospitalario con fluidos, insulina y corrección de potasio guiada por laboratorio","medication":"Insulina intravenosa y reposición de líquidos/electrolitos","clinicalNote":"Potasio de 3.2 mEq/L documentado: corregir hipopotasemia y diferir insulina hasta superar 3.5 mEq/L, bajo vigilancia hospitalaria.","urgent":true},{"name":"Ricardo Nava","symptoms":"«Llevo cinco días con más tos, la flema se puso verde y espesa, y hoy no puedo subir a mi casa sin pararme a descansar. Estoy usando el inhalador de rescate cada hora y no me compone.»","record":{"Paciente":"Ricardo Nava, 68 años, exalbañil. Caso 13 · Nivel 3 (avanzado).","Antecedentes":"Enfermedad pulmonar obstructiva crónica diagnosticada hace 8 años, FEV1 de 42 % del predicho, fenotipo agudizador: dos exacerbaciones en el último año, una de ellas con hospitalización. Tratamiento: indacaterol/glicopirronio 110/50 µg cada 24 h, budesónida 400 µg cada 12 h y salbutamol de rescate. Tabaquismo de 45 paquetes-año, fumador activo. Hipertensión arterial en tratamiento con amlodipino 5 mg cada 24 h. Nunca ha usado oxígeno domiciliario.","Motivo de consulta":"«Llevo cinco días con más tos, la flema se puso verde y espesa, y hoy no puedo subir a mi casa sin pararme a descansar. Estoy usando el inhalador de rescate cada hora y no me compone.»","Exploración":"TA 132/80 mmHg · FC 104 lpm · FR 28 rpm · T 38.1 °C · SpO₂ 88 % al aire. Tórax hiperinsuflado, espiración prolongada con sibilancias difusas, tiraje subcostal y uso de músculos accesorios, habla en frases cortas, cianosis labial leve. Sin ingurgitación yugular, sin edema de tobillos, sin galope.","Laboratorio":"Leucocitos 13 800/µL (4500–11 000) con 82 % neutrófilos · PCR 68 mg/L (<5) · pH 7.34 (7.35–7.45) · pCO₂ 52 mmHg (35–45) · pO₂ 56 mmHg (80–100) · Bicarbonato 28 mEq/L (22–26) · Hemoglobina 15.8 g/dL (13–17) · Radiografía de tórax con hiperinsuflación y sin infiltrados · ProBNP 320 pg/mL (<300 para su edad)."},"diagnosis":"Exacerbación infecciosa de EPOC con acidosis respiratoria agudizada","plan":"Broncodilatadores, corticoide y valorar ventilación no invasiva y antibiótico según indicación","medication":"Broncodilatadores inhalados y corticoide sistémico","clinicalNote":"Valorar antibióticos por datos de infección y ventilación no invasiva ante acidosis.","urgent":true},{"name":"Alfonso Cárdenas","symptoms":"«Llevo una semana con las piernas más hinchadas, me despierto ahogado a media noche y ya no aguanto acostado. Subí cuatro kilos de peso.»","record":{"Paciente":"Alfonso Cárdenas, 72 años, jubilado. Caso 14 · Nivel 3 (avanzado).","Antecedentes":"Insuficiencia cardiaca con fracción de eyección de 32 % documentada por ecocardiograma hace cuatro meses, de origen isquémico. Fibrilación auricular permanente, hipertensión arterial y diabetes tipo 2. Tratamiento: carvedilol 6.25 mg cada 12 h, sacubitrilo/valsartán 49/51 mg cada 12 h, espironolactona 25 mg cada 24 h, empagliflozina 10 mg cada 24 h y furosemida 40 mg cada 24 h. Dos ingresos por descompensación en seis meses. En las fiestas familiares abandonó la restricción de sal.","Motivo de consulta":"«Llevo una semana con las piernas más hinchadas, me despierto ahogado a media noche y ya no aguanto acostado. Subí cuatro kilos de peso.»","Exploración":"TA 98/62 mmHg · FC 96 lpm irregular · FR 26 rpm · SpO₂ 90 % · T 36.6 °C. Ingurgitación yugular a 45°, estertores bibasales hasta campos medios, edema con fóvea hasta la rodilla, galope con tercer ruido, extremidades frías. Peso 82 kg (basal 78 kg).","Laboratorio":"NT-proBNP 4 200 pg/mL (<125 para su edad) · Creatinina 1.5 mg/dL (basal 1.3) · Potasio 4.6 mEq/L · Sodio 133 mEq/L · Hemoglobina 12.0 g/dL · TSH 2.1 mUI/L · Glucosa 168 mg/dL · HbA1c 8.1 % · Lactato 1.8 mmol/L · Troponina ultrasensible negativa en dos muestras seriadas · Radiografía con congestión hiliar y derrame bilateral."},"diagnosis":"Insuficiencia cardiaca aguda descompensada con fracción de eyección reducida y perfil congestivo","plan":"Diurético IV y monitorización de congestión, función renal y electrolitos","medication":"Diurético de asa intravenoso","clinicalNote":"Requiere monitorizar congestión, presión arterial, función renal y electrolitos.","urgent":true},{"name":"Verónica Salas","symptoms":"«Me siento lenta, tengo frío todo el tiempo, se me cae el pelo y subí seis kilos sin comer más. Y estoy estreñida.»","record":{"Paciente":"Verónica Salas, 45 años, maestra de primaria. Caso 15 · Nivel 3 (avanzado).","Antecedentes":"Tiroiditis de Hashimoto diagnosticada hace tres años, con levotiroxina 100 µg cada 24 h. Abandonó el tratamiento hace cuatro meses porque se sentía «bien». Dislipidemia sin tratamiento. Madre y hermana con hipotiroidismo. Sin cardiopatía conocida.","Motivo de consulta":"«Me siento lenta, tengo frío todo el tiempo, se me cae el pelo y subí seis kilos sin comer más. Y estoy estreñida.»","Exploración":"FC 54 lpm · TA 128/84 mmHg · T 36.0 °C · Peso 68 kg (62 kg hace seis meses) · Talla 1.62 m. Piel seca y fría, edema periorbitario, macroglosia leve, voz ronca, bocio difuso no doloroso, reflejo aquiliano con relajación lenta. Sin soplo, sin galope, sin edema de miembros inferiores.","Laboratorio":"TSH 38 mUI/L (0.4–4.0) · T4 libre 0.42 ng/dL (0.8–1.8) · Anticuerpos anti-TPO >600 UI/mL (<35) · Colesterol total 268 mg/dL (<200) · LDL 176 mg/dL (<100) · CPK 420 U/L (30–200) · Hemoglobina 11.6 g/dL (12–16) con VCM de 88 fL · Sodio 135 mEq/L · Creatinina 1.0 mg/dL · Glucosa 92 mg/dL · Electrocardiograma con bradicardia sinusal y voltajes normales."},"diagnosis":"Hipotiroidismo primario manifiesto por tiroiditis de Hashimoto, con abandono del tratamiento","plan":"Reevaluar reposición de levotiroxina y controlar TSH en seguimiento","medication":"Levotiroxina","clinicalNote":"Reiniciar o ajustar bajo supervisión y controlar TSH; considerar comorbilidades cardiacas.","urgent":false},{"name":"Emilio Fuentes","symptoms":"«Vengo porque mi hija leyó que hay medicamentos más cómodos que el Sintrom, sin tantos análisis. Y a veces se me olvida la pastilla.»","record":{"Paciente":"Emilio Fuentes, 83 años, pensionado. Caso 16 · Nivel 3 (avanzado).","Antecedentes":"Fibrilación auricular permanente de seis años, hipertensión arterial, enfermedad renal crónica G3b y diabetes tipo 2 sin complicaciones. Anticoagulado con warfarina 5 mg cada 24 h con INR inestable: dos valores subterapéuticos y uno supraterapéutico en los últimos seis meses. Peso 57 kg. Sin sangrados previos ni caídas recientes. CHA₂DS₂-VASc de 5, HAS-BLED de 3.","Motivo de consulta":"«Vengo porque mi hija leyó que hay medicamentos más cómodos que el Sintrom, sin tantos análisis. Y a veces se me olvida la pastilla.»","Exploración":"TA 142/86 mmHg · FC 88 lpm irregular · FR 18 rpm · SpO₂ 96 % · T 36.5 °C · Peso 57 kg, talla 1.64 m. Pulso irregular sin déficit, sin soplos nuevos, sin edemas, sin equimosis ni sangrado activo. Fuerza y marcha conservadas, sin datos de caída reciente.","Laboratorio":"Creatinina 1.6 mg/dL (0.7–1.2) · Depuración de creatinina estimada 28 mL/min/1.73 m² (>60) · Hemoglobina 12.4 g/dL · Plaquetas 210 000/µL · INR 1.6 (inestable) · Albúmina 3.8 g/dL · ALT 24 U/L · TSH 2.4 mUI/L · HbA1c 7.4 %."},"diagnosis":"Fibrilación auricular permanente con indicación de anticoagulación oral y riesgo embólico alto","plan":"Valorar anticoagulación ajustada a edad, peso, función renal y riesgo hemorrágico","medication":"Anticoagulante oral indicado según perfil clínico","clinicalNote":"Elegir y ajustar según función renal, edad, interacciones y riesgo hemorrágico.","urgent":false},{"name":"Norma Escobedo","symptoms":"«Desde ayer me falta el aire de repente y me duele aquí, del lado derecho, al respirar hondo. También se me hinchó la pantorrilla derecha y la siento caliente.»","record":{"Paciente":"Norma Escobedo, 66 años, costurera. Caso 17 · Nivel 3 (crítico).","Antecedentes":"Artroplastia total de rodilla derecha hace nueve días, con profilaxis suspendida al egreso. Obesidad (IMC 34), hipertensión arterial tratada con amlodipino y enfermedad renal crónica G4 en seguimiento por nefrología. Sin episodios previos de trombosis. No usa estrógenos.","Motivo de consulta":"«Desde ayer me falta el aire de repente y me duele aquí, del lado derecho, al respirar hondo. También se me hinchó la pantorrilla derecha y la siento caliente.»","Exploración":"TA 118/70 mmHg · FC 112 lpm · FR 28 rpm · T 37.2 °C · SpO₂ 89 % al aire. Pantorrilla derecha 3 cm mayor que la izquierda, con empastamiento y calor, sin eritema extenso. Sin sibilancias, sin crepitantes, sin ingurgitación yugular. Peso 84 kg.","Laboratorio":"Dímero D 4 800 ng/mL (<500) · Gasometría: pH 7.46, pO₂ 58 mmHg, pCO₂ 30 mmHg, bicarbonato 21 mEq/L · Lactato 2.2 mmol/L · Troponina ultrasensible 32 ng/L (valor normal según el ensayo) · Creatinina 2.4 mg/dL (0.6–1.1) · Depuración estimada 25 mL/min/1.73 m² · Plaquetas 230 000/µL · Hemoglobina 11.8 g/dL · Angiotomografía pulmonar: defecto de repleción en ramas lobares derechas."},"diagnosis":"Tromboembolismo pulmonar agudo con trombosis venosa profunda, de riesgo intermedio-bajo","plan":"Anticoagulación según función renal y riesgo; monitorización y estratificación","medication":"Anticoagulante terapéutico","clinicalNote":"Estratificar gravedad, contraindicaciones y necesidad de ingreso.","urgent":true},{"name":"Aurelio Prieto","symptoms":"«Anoche me desperté con el pie hecho bolas, no aguanto ni la sábana. Ya me había pasado otras veces, pero nunca tan fuerte.»","record":{"Paciente":"Aurelio Prieto, 59 años, velador. Caso 18 · Nivel 3 (avanzado).","Antecedentes":"Gota crónica de doce años con tofos en pabellones auriculares y codos, cuatro o cinco crisis al año. Enfermedad renal crónica G4 en seguimiento. Hipertensión arterial tratada con enalapril 10 mg cada 12 h y hidroclorotiazida 25 mg cada 24 h. Toma alopurinol 100 mg cada 24 h de forma irregular. No usa antiinflamatorios por indicación previa de su nefrólogo.","Motivo de consulta":"«Anoche me desperté con el pie hecho bolas, no aguanto ni la sábana. Ya me había pasado otras veces, pero nunca tan fuerte.»","Exploración":"T 37.6 °C · TA 146/88 mmHg · FC 92 lpm · FR 18 rpm. Primera articulación metatarsofalángica derecha con eritema, calor, aumento de volumen y dolor exquisito; tofos en hélix bilateral y codos. Sin heridas, sin puerta de entrada cutánea, sin úlceras en los pies. Pulsos pedios presentes.","Laboratorio":"Ácido úrico 9.8 mg/dL (3.5–7.2) · Creatinina 2.8 mg/dL (0.6–1.1) · TFGe 22 mL/min/1.73 m² (>90) · PCR 82 mg/L (<5) · Leucocitos 12 400/µL con 80 % neutrófilos · Hemoglobina 10.2 g/dL · Plaquetas 190 000/µL · Glucosa 104 mg/dL · Líquido articular: cristales con birrefringencia negativa, sin bacterias en la tinción de Gram."},"diagnosis":"Crisis aguda de gota en paciente con enfermedad renal crónica G4","plan":"Tratar crisis de gota con opción compatible con enfermedad renal y revisar interacciones","medication":"Corticoide de corta duración, si es apropiado","clinicalNote":"En enfermedad renal avanzada evitar AINE de rutina; valorar alternativas e interacciones.","urgent":false},{"name":"Samuel Ríos","symptoms":"«Mi esposa dice que amanecí hablando cosas sin sentido y que estoy muy dormido. No he ido al baño en cinco días.»","record":{"Paciente":"Samuel Ríos, 58 años, intendente. Caso 19 · Nivel 3 (crítico).","Antecedentes":"Cirrosis hepática de origen alcohólico, Child-Pugh B. Varices esofágicas grado II sin sangrado previo. Ascitis manejada con espironolactona 100 mg cada 24 h y furosemida 40 mg cada 24 h. Un episodio de encefalopatía hace seis meses, resuelto. Recaída alcohólica hace dos semanas y estreñimiento de cinco días.","Motivo de consulta":"«Mi esposa dice que amanecí hablando cosas sin sentido y que estoy muy dormido. No he ido al baño en cinco días.»","Exploración":"T 36.9 °C · TA 106/64 mmHg · FC 88 lpm · FR 18 rpm · SpO₂ 96 %. Somnoliento pero despertable, desorientado en tiempo y espacio, sin focalización ni déficit motor. Asterixis bilateral, fetor hepático, ictericia escleral, ascitis a tensión, circulación colateral. Sin rigidez de nuca ni signos meníngeos.","Laboratorio":"Amonio 145 µmol/L (15–45) · Bilirrubina total 4.2 mg/dL (0.2–1.2) · Albúmina 2.6 g/dL (3.5–5.0) · INR 1.9 (0.8–1.2) · Plaquetas 78 000/µL · Sodio 128 mEq/L (135–145) · Creatinina 1.4 mg/dL · Glucosa 88 mg/dL · Leucocitos 8 200/µL · Paracentesis: 180 polimorfonucleares/µL (<250), proteínas bajas, cultivo negativo."},"diagnosis":"Encefalopatía hepática grado II precipitada por estreñimiento y recaída alcohólica","plan":"Tratar desencadenante y usar lactulosa titulada con vigilancia clínica","medication":"Lactulosa","clinicalNote":"Tratar precipitantes, vigilar hidratación y estado mental; valorar rifaximina en contextos indicados.","urgent":true},{"name":"Rodolfo Madrid","symptoms":"«Vomité sangre dos veces y ahora hice del baño negro. Me mareo cuando me levanto y sudo frío.»","record":{"Paciente":"Rodolfo Madrid, 64 años, mecánico. Caso 20 · Nivel 3 (crítico).","Antecedentes":"Artrosis de rodilla en tratamiento con naproxeno 500 mg cada 12 h desde hace dos años. Cardiopatía isquémica con aspirina 81 mg cada 24 h. Hipertensión arterial con enalapril. Tabaquismo activo de 30 paquetes-año. Úlcera gástrica documentada hace cinco años, con H. pylori positivo que nunca se erradicó.","Motivo de consulta":"«Vomité sangre dos veces y ahora hice del baño negro. Me mareo cuando me levanto y sudo frío.»","Exploración":"TA 92/58 mmHg · FC 118 lpm · FR 24 rpm · SpO₂ 97 % · T 36.5 °C. Pálido, sudoroso, llenado capilar de 3 segundos, extremidades frías. Abdomen blando, con dolor leve en epigastrio y sin defensa. Tacto rectal con melena. Sin estigmas de hepatopatía, sin ascitis, sin circulación colateral.","Laboratorio":"Hemoglobina 7.2 g/dL (13–17) · Hematocrito 22 % · Plaquetas 240 000/µL · Urea 78 mg/dL (15–40) · Creatinina 1.1 mg/dL · INR 1.1 · Lactato 3.0 mmol/L · Grupo sanguíneo O positivo · Endoscopia: úlcera gástrica de 1.5 cm en curvatura menor con vaso visible no sangrante, H. pylori positivo, sin várices esofágicas."},"diagnosis":"Hemorragia digestiva alta por úlcera gástrica con vaso visible, en paciente con antiinflamatorios","plan":"Tratamiento endoscópico y supresión ácida IV con monitorización hospitalaria","medication":"Inhibidor de bomba de protones intravenoso","clinicalNote":"Tras hemostasia endoscópica y monitorización; suspender AINE desencadenantes.","urgent":true},{"name":"Daniela Cruz Nolasco","symptoms":"Daniela llega caminando apoyada en su compañera de departamento. Está somnolienta, responde lento y entre pregunta y pregunta se queda mirando fijo. Respira profundo y rápido; al acercarse, el aliento tiene un olor dulce, parecido a acetona o fruta madura. Los ojos se ven hundidos y el pliegue de la piel del antebrazo se descuelga lento. Signos: 122 latidos ","record":{"Nombre":"Daniela Cruz Nolasco","Edad":"22 años","Sexo":"Femenino","Ocupación":"Estudiante de séptimo semestre de Psicología, UAN; trabaja medio tiempo en una cafetería","Estado civil":"Soltera; vive en departamento compartido con dos compañeras","Motivo de consulta":"«Llevo dos días con náusea y vómito, me duele el estómago y respiro rápido y profundo; mi compañera dice que mi aliento huele raro, como a fruta, y que hoy me la pasé dormida y despistada».","Antecedentes hereditarios":"Madre con diabetes tipo 2; abuela materna con hipotiroidismo.","Antecedentes patológicos":"Diabetes mellitus tipo 1 diagnosticada a los 15 años, en esquema con insulina glargina por la mañana e insulina rápida antes de cada comida. Hospitalizada a los 17 años por un cuadro parecido, con diagnóstico de cetoacidosis diabética.","Antecedentes no patológicos":"Niega tabaco y alcohol. Alimentación irregular por los horarios de la cafetería; tres cafés al día. Hace tres días suspendió la insulina: una gastroenteritis le impedía retener alimentos y además se le terminó la receta.","Laboratorio":"Glucosa sérica: 412 mg/dL; pH arterial: 7.14; Presión parcial de CO2 (pCO2): 27 mmHg; Bicarbonato (HCO3): 10 mEq/L; Brecha aniónica: 24 mEq/L; Cuerpos cetónicos en sangre: 4.2 mmol/L; Potasio sérico: 5.4 mEq/L; Sodio sérico: 131 mEq/L; Creatinina: 1.2 mg/dL; Hemoglobina glucosilada (HbA1c): 11.8 %; Leucocitos: 15,600/μL"},"diagnosis":"Cetoacidosis diabética","plan":"Fluidoterapia, insulina IV y corrección de electrolitos en área monitorizada","medication":"Insulina intravenosa y líquidos con control de potasio","clinicalNote":"Cetoacidosis: tratamiento hospitalario monitorizado, no receta ambulatoria.","urgent":true},{"name":"Ricardo Padilla Estrada","symptoms":"Ricardo entra caminando lento, con la mano derecha presionando el centro del pecho. La piel de la cara y el cuello está sudorosa y pálida; habla en frases cortas y se detiene a mitad de frase para respirar. Signos: 108 latidos por minuto, presión 148/92. Se queda inmóvil en la camilla, sin buscar ninguna posición que alivie; el dolor no cambia al respirar ho","record":{"Nombre":"Ricardo Padilla Estrada","Edad":"35 años","Sexo":"Masculino","Ocupación":"Docente de educación física en una secundaria de Tepic; cursa una maestría en la UAN","Estado civil":"Casado, un hijo de 4 años","Motivo de consulta":"«Me despertó un dolor en el pecho como si me apretaran con una cuerda, se me va al brazo izquierdo y a la mandíbula, estoy sudando frío y no se me quita hace casi una hora».","Antecedentes hereditarios":"Padre con infarto al miocardio a los 44 años; abuelo paterno con «anginas de pecho» tratadas por años.","Antecedentes patológicos":"Dislipidemia detectada hace 3 años en un chequeo laboral, sin tratamiento ni seguimiento. Sobrepeso estable.","Antecedentes no patológicos":"Tabaquismo de 18 paquetes-año (una cajetilla diaria desde los 17 años). Dieta abundante en frituras y carne asada. Sedentario fuera del trabajo; cuatro cafés al día con mucho azúcar.","Laboratorio":"Troponina I ultrarreactiva: 3.6 ng/mL (control a las 3 h: 5.9); CK-MB: 52 ng/mL; Glucosa: 142 mg/dL; Colesterol LDL: 186 mg/dL; Colesterol HDL: 32 mg/dL; Triglicéridos: 310 mg/dL; Creatinina: 0.95 mg/dL; Hemoglobina: 15.2 g/dL; Electrocardiograma (estudio complementario): Elevación del segmento ST de 3 mm en II, III y aVF"},"diagnosis":"Infarto agudo de miocardio con elevación del ST de pared inferior","plan":"Activar reperfusión urgente y tratamiento antitrombótico según protocolo y contraindicaciones","medication":"Antiagregación y anticoagulación según protocolo","clinicalNote":"Activar reperfusión urgente y revisar contraindicaciones.","urgent":true},{"name":"Fernanda Ríos Salazar","symptoms":"Fernanda entra caminando, pero se detiene a mitad del consultorio para terminar la frase que estaba diciendo. Habla en frases cortas, se le nota el pulso en el cuello y prefiere quedarse de pie apoyada en la camilla a sentarse. Signos: 118 latidos por minuto, presión 112/70, respiración 24 por minuto, oxigenación 89 % con aire ambiente. No hay fiebre ni tos ","record":{"Nombre":"Fernanda Ríos Salazar","Edad":"28 años","Sexo":"Femenino","Ocupación":"Estudiante de maestría en Salud Pública, UAN; auxilia los sábados en un centro de salud","Estado civil":"Soltera; vive sola en Tepic","Motivo de consulta":"«Desde anoche me duele el lado derecho del pecho cuando respiro hondo, me falta el aire y el corazón va acelerado; vengo de llegar en autobús de Guadalajara, diez horas seguidas sin bajar».","Antecedentes hereditarios":"Madre con trombosis venosa profunda en la pierna a los 40 años, hospitalizada y anticoagulada.","Antecedentes patológicos":"Niega enfermedades crónicas. Toma anticonceptivos orales combinados (con estrógenos) desde hace 3 años, sin revisiones recientes.","Antecedentes no patológicos":"Viaje en autobús de 10 horas la víspera. No fuma; alcohol social. Peso normal. Sin cirugías, embarazos ni inmovilizaciones previas.","Laboratorio":"D-dímero: 2,850 ng/mL; Gasometría: pH: 7.49; Gasometría: pO2: 61 mmHg; Gasometría: pCO2: 29 mmHg; Oxigenación (aire ambiente): 89 %; Troponina I: 0.12 ng/mL; Leucocitos: 9,200/μL; Angio-TC de tórax (estudio complementario): Defecto de llenado en la rama lobar inferior de la arteria pulmonar derecha"},"diagnosis":"Embolia pulmonar de rama lobar derecha","plan":"Anticoagulación tras estratificar riesgo y descartar contraindicaciones","medication":"Anticoagulante terapéutico","clinicalNote":"Elegir según riesgo de sangrado, estabilidad hemodinámica y función renal.","urgent":true},{"name":"Eduardo Nieves Portillo","symptoms":"Eduardo llega sudando, camina despacio con la cabeza y el cuello rígidos, como si llevara un collar puesto. Evita la luz del consultorio girando el cuerpo antes que los ojos. Al quererle flexionar el cuello, las rodillas se le doblan (Brudzinski) y resiste la extensión de la pierna (Kernig). En tórax y abdomen se ven puntitos morados que no se borran al pres","record":{"Nombre":"Eduardo Nieves Portillo","Edad":"19 años","Sexo":"Masculino","Ocupación":"Estudiante de primer semestre de Ingeniería en Sistemas, UAN","Estado civil":"Soltero; vive en una casa de estudiantes con cinco compañeros","Motivo de consulta":"«Desde esta mañana tengo 39 grados, me duele la cabeza como nunca en la vida, la nuca no me deja bajar la barbilla y la luz me molesta; en el torso me salieron manchitas moradas pequeñas».","Antecedentes hereditarios":"Sin antecedentes relevantes; padres sanos.","Antecedentes patológicos":"Niega padecimientos crónicos, cirugías y traumatismos. No cuenta con vacunación contra meningococo documentada; cartilla incompleta.","Antecedentes no patológicos":"Convivencia estrecha con cinco estudiantes en una casa pequeña; comparten botellas, utensilios y ventiladores. No fuma; asiste los fines de semana a fiestas con poca ventilación.","Laboratorio":"LCR: presión de apertura: 27 cm H2O; LCR: leucocitos: 3,100/μL (92 % neutrófilos); LCR: glucosa (glucorraquia): 26 mg/dL; LCR: proteínas (proteinorraquia): 220 mg/dL; LCR: tinción de Gram: Diplococos Gram negativos intracelulares; Glucosa sérica: 104 mg/dL; Leucocitos en sangre: 21,000/μL; Proteína C reactiva: 210 mg/L; Lactato sérico: 3.4 mmol/L"},"diagnosis":"Meningitis bacteriana meningocócica","plan":"Antibióticos IV urgentes y aislamiento indicado, con evaluación hospitalaria","medication":"Antibiótico intravenoso inmediato, p. ej. ceftriaxona según protocolo","clinicalNote":"Meningitis meningocócica: aislamiento, atención urgente y evaluación de contactos.","urgent":true},{"name":"Alejandra Ocampo Vidal","symptoms":"Alejandra entra encorvada hacia adelante, con las manos presionando el estómago alto y los ojos apretados. Llega con una bolsa de vómito reciente. Prefiere quedarse de pie o sentada inclinada hacia adelante; el dolor no cambia al acostarse de lado ni al presionar el abdomen. Signos: 110 latidos por minuto, presión 104/68, temperatura 37.8. El abdomen se ve d","record":{"Nombre":"Alejandra Ocampo Vidal","Edad":"24 años","Sexo":"Femenino","Ocupación":"Estudiante de octavo semestre de Derecho, UAN; mesera los fines de semana","Estado civil":"Soltera; comparte departamento con dos compañeras de carrera","Motivo de consulta":"«Anoche celebramos el cumpleaños de un amigo, tomé bastante, y desde la madrugada me duele el estómago arriba, un dolor que atraviesa hacia la espalda como un cinturón; he vomitado cuatro veces y no se me quita».","Antecedentes hereditarios":"Madre con cálculos en la vesícula operada hace 5 años; padre con hipertensión arterial.","Antecedentes patológicos":"Niega padecimientos crónicos, cirugías previas y medicamentos de uso regular.","Antecedentes no patológicos":"Ingesta de alcohol en episodios de atracón los fines de semana (6 a 8 copas) desde los 20 años. No fuma. Alimentación irregular con mucha fritura en el trabajo.","Laboratorio":"Lipasa: 915 U/L; Amilasa: 680 U/L; Leucocitos: 16,800/μL; Glucosa: 152 mg/dL; AST: 118 U/L; ALT: 86 U/L; Proteína C reactiva: 148 mg/L; Calcio total: 8.0 mg/dL; Creatinina: 1.1 mg/dL; Ultrasonido abdominal (estudio complementario): Páncreas aumentado de volumen con halo peripancreático; vesícula sin litiasis"},"diagnosis":"Pancreatitis aguda alcohólica","plan":"Hidratación guiada por respuesta, analgesia y vigilancia de complicaciones","medication":"Analgésico y líquidos intravenosos ajustados","clinicalNote":"No indicar antibiótico preventivo de rutina; reevaluar volumen y complicaciones.","urgent":true},{"name":"Katia Arana Ibarra","symptoms":"Katia llega con un suéter puesto a pesar del calor del consultorio y trae un escalofrío reciente que le sacude los hombros. Al golpear suavemente con el borde de la mano la región lumbar derecha se encoge del dolor (Giordano positivo). Signos: 104 latidos por minuto, presión 108/70, temperatura 38.9. El abdomen está blando y sin puntos dolorosos; el bajo vie","record":{"Nombre":"Katia Arana Ibarra","Edad":"23 años","Sexo":"Femenino","Ocupación":"Estudiante de sexto semestre de Enfermería, UAN; hace prácticas en un hospital","Estado civil":"Soltera; vive con una hermana en Tepic","Motivo de consulta":"«Llevo tres días con ardor al orinar y ganas de ir todo el tiempo; desde ayer tengo 38 y medio de fiebre, me duele la espalda de un lado como si me golpearan y hoy me dio náusea».","Antecedentes hereditarios":"Madre con diabetes tipo 2 en tratamiento; padre sano.","Antecedentes patológicos":"Cistitis hace 8 meses: se automedicó con un antibiótico de sobres que tomó «tres días y abandonó». Niega litiasis, embarazos y cirugías.","Antecedentes no patológicos":"Hidratación escasa (menos de un litro de agua al día). Retiene la orina durante clases y turnos hospitalarios. No usa anticonceptivos hormonales.","Laboratorio":"EGO: esterasa leucocitaria: +++ (positiva); EGO: nitritos: Positivos; EGO: piuria: > 50 leucocitos/μL; Urocultivo: Escherichia coli > 100,000 UFC/mL; sensible a ciprofloxacino y ceftriaxona; Leucocitos en sangre: 15,900/μL (87 % neutrófilos); Proteína C reactiva: 102 mg/L; Creatinina: 0.9 mg/dL; Glucosa: 98 mg/dL"},"diagnosis":"Pielonefritis aguda derecha (infección urinaria alta no complicada)","plan":"Antibiótico apropiado según urocultivo, resistencia local y alergias","medication":"Antibiótico sistémico guiado por urocultivo","clinicalNote":"Elegir según susceptibilidad, alergias y función renal; valorar gravedad.","urgent":false},{"name":"Bruno Delgadillo Ruiz","symptoms":"Bruno se sienta despacio y se apoya en el mostrador al levantarse. La palidez es visible en piel y conjuntivas; la lengua se ve lisa, brillante y roja (glositis). Al caminar por el consultorio hay una inestabilidad leve que compensa mirando el piso. Signos: 98 latidos por minuto, presión 104/64. La sensibilidad vibratoria en los tobillos está disminuida.","record":{"Nombre":"Bruno Delgadillo Ruiz","Edad":"21 años","Sexo":"Masculino","Ocupación":"Estudiante de quinto semestre de Biología, UAN; ayuda en un vivero los sábados","Estado civil":"Soltero; vive en residencia estudiantil del campus","Motivo de consulta":"«Me siento agotado desde hace meses, se me duermen las manos y los pies con hormigueo, me cuesta caminar derecho, se me puso la lengua roja y lisa y todos me dicen que estoy pálido».","Antecedentes hereditarios":"Abuela materna con anemia «que se trataba con inyecciones» durante años; padres sanos.","Antecedentes patológicos":"Niega padecimientos diagnosticados, cirugías y medicación regular; no toma vitaminas ni suplementos.","Antecedentes no patológicos":"Veganismo estricto desde hace 3 años, sin suplementación de B12 y con escasa ingesta de alimentos fortificados. No fuma; consume de 2 a 3 bebidas energéticas al día.","Laboratorio":"Hemoglobina: 8.7 g/dL; Volumen corpuscular medio (VCM): 114 fL; Leucocitos: 3,100/μL; Plaquetas: 132,000/μL; Reticulocitos: 0.3 %; Vitamina B12: 74 pg/mL; Ácido fólico: 11 ng/mL; Lactato deshidrogenasa (LDH): 685 U/L; Bilirrubina indirecta: 1.9 mg/dL; Frotis de sangre periférica (estudio complementario): Macrocitosis, ovalocitos y neutrófilos hipersegmentados (más de 5 lóbulos)"},"diagnosis":"Anemia megaloblástica por deficiencia de vitamina B12","plan":"Reposición de vitamina B12 y búsqueda de la causa de deficiencia","medication":"Vitamina B12 oral en dosis terapéutica o intramuscular","clinicalNote":"La vía depende de la causa y de la afectación neurológica; investigar malabsorción.","urgent":false},{"name":"Monserrat Zepeda Lugo","symptoms":"Monserrat se sienta y no deja de mover las manos; al extenderlas hay un temblor fino y constante. La piel está cálida y húmeda. Los ojos se ven prominentes con la esclera visible entre el iris y el párpado superior, y al mirar hacia abajo el párpado se retrasa. En el cuello se palpa una tiroides aumentada de tamaño, lisa y sin dolor, que asciende con la degl","record":{"Nombre":"Monserrat Zepeda Lugo","Edad":"26 años","Sexo":"Femenino","Ocupación":"Estudiante de maestría en Ciencias Biológicas, UAN","Estado civil":"Casada; sin hijos","Motivo de consulta":"«He bajado 9 kilos en tres meses comiendo de todo y hasta más de lo normal, el corazón me late muy rápido todo el día, sudo sin motivo, tiemblo y últimamente todo me irrita; mi mamá dice que se me están saliendo los ojos».","Antecedentes hereditarios":"Madre con hipotiroidismo por tiroiditis de Hashimoto en tratamiento; tía materna con «tiroides activa» operada hace años.","Antecedentes patológicos":"Niega padecimientos diagnosticados; no toma medicación de forma regular.","Antecedentes no patológicos":"Cuatro o cinco cafés al día; sueño irregular por la maestría; no fuma; niega consumo de suplementos o productos «quemadores».","Laboratorio":"TSH: 0.008 μUI/mL; T4 libre: 3.1 ng/dL; T3 total: 340 ng/dL; TRAb (anticuerpos contra el receptor de TSH): 7.2 IU/L; Anti-TPO: 88 UI/mL; Glucosa: 96 mg/dL; Colesterol total: 118 mg/dL; Electrocardiograma (estudio complementario): Taquicardia sinusal a 116 lpm; Ultrasonido tiroideo (estudio complementario): Tiroides aumentada de tamaño con hipervascularización difusa («infierno tiroideo»)"},"diagnosis":"Enfermedad de Graves (hipertiroidismo autoinmune)","plan":"Antitiroideo y control sintomático según evaluación y contraindicaciones","medication":"Antitiroideo, p. ej. metimazol, si está indicado","clinicalNote":"Evaluar embarazo, contraindicaciones, hemograma, hígado y control de síntomas.","urgent":false},{"name":"Ismael Cárdenas Torres","symptoms":"Ismael tose dos veces durante la presentación de la ficha; la tos seca primero y luego con flema delgada que se lleva en un pañuelo. Está adelgazado, con ropa amplia que no le queda de esta semana. Signos: 94 latidos por minuto, presión 110/70, temperatura 37.4. A la auscultación hay estertores en el vértice del pulmón derecho; el resto del examen es normal.","record":{"Nombre":"Ismael Cárdenas Torres","Edad":"22 años","Sexo":"Masculino","Ocupación":"Estudiante de séptimo semestre de Agronomía, Unidad Académica de Agricultura, UAN","Estado civil":"Soltero; vive con su familia en una zona rural del estado, comparte cuarto con un tío","Motivo de consulta":"«Llevo más de un mes y medio con tos que no se me quita y con flema; la semana pasada escupí con un poco de sangre, de noche sudo tanto que me cambio la camiseta y he bajado como 7 kilos sin querer».","Antecedentes hereditarios":"Sin antecedentes relevantes; padres sanos.","Antecedentes patológicos":"El tío con quien comparte cuarto fue diagnosticado con tuberculosis pulmonar hace un año y completó su tratamiento. Niega otras enfermedades; sin estudios previos de VIH.","Antecedentes no patológicos":"Vivienda pequeña con poca ventilación; duerme con el tío en el mismo cuarto. No fuma; alcohol social. No ha viajado fuera del estado.","Laboratorio":"Baciloscopia de esputo (tinción Ziehl-Neelsen): BAAR ++ (positiva); GeneXpert MTB/RIF (estudio complementario): Mycobacterium tuberculosis detectado; sin resistencia a rifampicina; Leucocitos: 8,900/μL; Proteína C reactiva: 64 mg/L; Velocidad de sedimentación globular (VSG): 78 mm/h; Prueba de VIH (estudio complementario): No reactiva; Glucosa: 92 mg/dL; Radiografía de tórax (estudio complementario): Infiltrado con cavitación en el lóbulo superior derecho"},"diagnosis":"Tuberculosis pulmonar","plan":"Tratamiento combinado antituberculoso supervisado y notificación según normativa","medication":"Esquema combinado antituberculoso según programa local","clinicalNote":"Tratamiento supervisado con seguimiento, pruebas de sensibilidad y salud pública.","urgent":false},{"name":"Adrián Beltrán Iribe","symptoms":"Adrián llega con la mejilla derecha inflamada por la extracción dental, pálido y con una somnolencia leve que su madre comenta («hoy está despistado»). A la palpación del hipocondrio derecho hay dolor sin defensa ni rebote; en las escleras se aprecia un tinte amarillo tenue. Signos: 94 latidos por minuto, presión 110/70, temperatura 37.1.","record":{"Nombre":"Adrián Beltrán Iribe","Edad":"21 años","Sexo":"Masculino","Ocupación":"Estudiante de cuarto semestre de Administración, UAN","Estado civil":"Soltero; vive con su familia en Tepic","Motivo de consulta":"«Me sacaron una muela hace tres días y me duele muchísimo; he tomado paracetamol de mil miligramos cada tres o cuatro horas, día y noche, y también un antigripal que me recomendaron en la farmacia. Hoy me siento mal, con náusea, y me duele aquí abajo de las costillas del lado derecho».","Antecedentes hereditarios":"Madre con gastritis crónica; padre sano.","Antecedentes patológicos":"Niega padecimientos diagnosticados, consumo de alcohol y medicación crónica; niega alergias.","Antecedentes no patológicos":"Automedicación habitual con analgésicos de mostrador. No fuma; bebe refresco a diario. La automedicación le parece «normal, si es de farmacia».","Laboratorio":"AST: 420 U/L; ALT: 465 U/L; Bilirrubina total: 2.4 mg/dL; INR (tiempo de protrombina internacional): 1.7; Creatinina: 1.3 mg/dL; Glucosa: 88 mg/dL; Fosfatasa alcalina: 118 U/L; Paracetamol sérico (estudio complementario): 64 μg/mL a más de 24 horas de la última toma; Serologías de hepatitis A, B y C (estudio complementario): Negativas"},"diagnosis":"Hepatotoxicidad por paracetamol (sobredosis escalonada)","plan":"Antídoto N-acetilcisteína y atención toxicológica urgente con pruebas seriadas","medication":"N-acetilcisteína","clinicalNote":"Urgencia toxicológica; evaluar concentración, tiempos de exposición y función hepática.","urgent":true}];
 const facts=game._hhClinicalFacts;
 const caseId=(st.order||[])[st.index];
 const fact=facts[caseId];
 if(!fact)return;
 const diff=Math.max(1,Math.min(3,game.getVariables().get('Dificultad').getAsNumber()||1));
 const mods=(game._hhProgression||{}).upgrades||{};
 const examSeconds=mods.exam?3:5, labSeconds=mods.lab?6:10;
 const savedKey='hospital_h_medical_extension_v1';
 let saved=game._hhMedical;
 if(!saved){try{saved=JSON.parse(localStorage.getItem(savedKey)||'null')}catch(_e){};saved=saved||{xp:0,level:1,history:[],encyclopedia:[],shifts:0};game._hhMedical=saved;}
 const persist=()=>{try{localStorage.setItem(savedKey,JSON.stringify(saved))}catch(_e){}};
 const ui=runtimeScene._hhMedicalUI||(runtimeScene._hhMedicalUI={caseId:-1,panel:false,tab:'exam'});
 if(ui.caseId!==caseId){if(stale)stale.remove();ui.caseId=caseId;ui.panel=false;ui.tab='exam';ui.exam=[];ui.talk=[];ui.notice='';ui.lastAnswerCase=st.answered?caseId:-1;ui.treatmentViewed=false;}
 const canStudy=()=>!runtimeScene._pauseActive&&!st.done&&!st.answered&&!st._hhRxOpen;
 const costTime=(seconds)=>{st.startedAt=Number(st.startedAt||Date.now())-seconds*1000;st._hhPatientStartedAt=Number(st._hhPatientStartedAt||Date.now())-seconds*1000;};
 const record=fact.record||{};
 const source=(key)=>String(record[key]||'').trim();
 const antecedents=Object.keys(record).filter(k=>/antecedentes/i.test(k)).map(k=>k+': '+source(k)).join(' | ');
 const examination=source('Exploración')||source('Expediente')||String(fact.symptoms||'');
 const vital=source('Exploración')||source('Expediente')||String(fact.symptoms||'');
 const labSource=source('Laboratorio')||source('Expediente');
 const labSegments=labSource.split(/\s*[·;]\s*/).map(s=>s.trim()).filter(Boolean);
 const definitions=[
  {id:'hematologia',name:'Biometría hemática',re:/hemoglobina(?!\s*glucosilada)|hematocrito|leucocitos|plaquetas|reticulocitos|frotis|volumen corpuscular|\bVCM\b|neutrófilos/i},
  {id:'quimica',name:'Glucosa, riñón y electrolitos',re:/glucosa|glucemia|creatinina|urea|\bTFGe\b|\bsodio\b|\bpotasio\b|\bcloro\b|\bHbA1c\b|albumina\/creatinina|albúmina\/creatinina/i},
  {id:'gasometria',name:'Gasometría y cetonas',re:/\bpH\b|pCO.?2|pO.?2|gasometría|bicarbonato|anión gap|brecha aniónica|cetonas|cetónicos|osmolalidad/i},
  {id:'orina',name:'Orina y urocultivo',re:/\bEGO\b|urocultivo|piuria|nitritos|esterasa leucocitaria|sedimento urinario|proteinuria|albúmina\/creatinina/i},
  {id:'imagen',name:'Imagen y gabinete',re:/radiograf[ií]a|angio.?TC|tomograf[ií]a|ultrasonido|ecocardiograma|electrocardiograma|\bECG\b|\bTAC\b/i},
  {id:'micro',name:'Microbiología y LCR',re:/baciloscopia|GeneXpert|cultivo|tinci[oó]n de Gram|\bLCR\b|diplococos|prueba de VIH|serolog[ií]as|esputo/i},
  {id:'hormonas',name:'Hormonas y vitaminas',re:/\bTSH\b|\bT4\b|\bT3\b|\bTRAb\b|\bAnti-TPO\b|vitamina B12|[aá]cido f[oó]lico|ferritina/i},
  {id:'marcadores',name:'Marcadores cardiovasculares y coagulación',re:/troponina|d[ií]mero.?D|\bINR\b|\bproBNP\b|\bBNP\b|tiempo de protrombina/i},
  {id:'hepatico',name:'Hígado y páncreas',re:/\bAST\b|\bALT\b|bilirrubina|lipasa|amilasa|fosfatasa alcalina|\bLDH\b|paracetamol s[eé]rico/i}
 ];
 const studies=definitions.map(d=>{
   const values=labSegments.filter(s=>d.re.test(s));
   return {...d,result:values.length?values.slice(0,5).join(' · '):'No hay un resultado de esta prueba documentado en el expediente. No se inventan valores.', useful:values.length>0};
 });
 const testBank=st._hhMedicalTests||(st._hhMedicalTests={});
 const tests=testBank[caseId]||(testBank[caseId]={done:[],bonus:0,penalty:0});
 if(!Array.isArray(tests.done))tests.done=[];
 const history=st._hhPatientHistory||(st._hhPatientHistory={});
 const notes=history[caseId]||(history[caseId]=[]);
 const recordNote=(section,question,response,grade)=>{notes.push({section,question,response,grade});};
 if(st.answered&&ui.lastAnswerCase!==caseId){
   ui.lastAnswerCase=caseId;
   const base=Array.isArray(game._clinicCases)?game._clinicCases[caseId]:null;
   const success=!!base&&st.selectedChoice===base[4];
   saved.xp=(Number(saved.xp)||0)+(success?75:15);
   saved.level=1+Math.floor(saved.xp/250);
   saved.history=Array.isArray(saved.history)?saved.history:[];
   saved.history.unshift({patient:st.index+1,caseId:caseId+1,correct:success,when:new Date().toLocaleDateString('es-MX')});
   saved.history=saved.history.slice(0,100);
   persist();
 }
 const canvas=document.querySelector('canvas');if(!canvas)return;
 let el=document.getElementById(rootId);
 if(!el){
   el=document.createElement('div');el.id=rootId;
   el.style.cssText='position:fixed;z-index:9000;pointer-events:none;color:#fff;font-family:monospace;box-sizing:border-box;';
   el.innerHTML='<button data-open style="pointer-events:auto;position:fixed;top:265px;left:16px;background:#193e58;border:3px solid #d8b36d;border-radius:5px;color:white;font:bold 14px monospace;padding:8px 12px;cursor:pointer">🩺 Herramientas médicas</button><section data-panel style="display:none;pointer-events:auto;position:absolute;inset:9% 13%;max-height:82%;background:#19384b;border:5px ridge #d7b26c;box-shadow:0 12px 36px #000b;padding:14px;overflow:auto;box-sizing:border-box"><header style="display:flex;justify-content:space-between;gap:12px;align-items:center"><strong style="font-size:19px">MedQuest · ÁREA MÉDICA</strong><button data-close style="cursor:pointer">✕ Cerrar</button></header><div data-status style="margin:12px 0;color:#bdefff;font-size:13px"></div><nav data-tabs style="display:flex;flex-wrap:wrap;gap:5px;margin:10px 0"></nav><div data-content style="font-size:14px;line-height:1.55"></div></section>';
   document.body.appendChild(el);
   el.querySelector('[data-open]').onclick=()=>{ui.panel=true;render();};
   el.querySelector('[data-close]').onclick=()=>{ui.panel=false;render();};
 }
 const bounds=canvas.getBoundingClientRect();
 el.style.left=bounds.left+'px';el.style.top=bounds.top+'px';el.style.width=bounds.width+'px';el.style.height=bounds.height+'px';
 const fmtTime=(sec)=>String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
 const elapsed=Math.max(0,Math.floor((Date.now()-(Number(st._hhPatientStartedAt)||Date.now()))/1000));
 const shift=Math.floor(Number(st.index||0)/5)%2===0?'Día':'Noche';
 const health=st.answered?100:Math.max(10,100-Math.floor(elapsed/15)*3);
 const status=`Paciente ${st.index+1}/${(st.order||[]).length} · Caso ${caseId+1} · Turno ${shift} · Salud lúdica ${health}% · Tiempo ${fmtTime(elapsed)} · XP ${saved.xp||0}`;
 const tabs=[['exam','Exploración'],['lab','Laboratorio'],['talk','Entrevista'],['treat','Tratamiento'],['story','Historia'],['guide','Tutorial'],['book','Enciclopedia'],['record','Progreso']];
 const mkButton=(label,fn,disabled=false)=>{const b=document.createElement('button');b.textContent=label;b.disabled=disabled;b.style.cssText='background:#d8b36d;color:#172b38;border:2px solid #ffe0a1;border-radius:3px;padding:8px;margin:4px;font:bold 13px monospace;cursor:pointer;white-space:normal;text-align:left;';if(disabled)b.style.opacity='.52';b.onclick=fn;return b;};
 function render(){
   if(!el.isConnected)return;
   const panel=el.querySelector('[data-panel]');panel.style.display=ui.panel?'block':'none';el.querySelector('[data-open]').style.display=ui.panel?'none':'block';
   if(!ui.panel)return;
   el.querySelector('[data-status]').textContent=status;
   const nav=el.querySelector('[data-tabs]');nav.replaceChildren();
   tabs.forEach(([id,title])=>{const b=mkButton(title,()=>{ui.tab=id;render()});if(ui.tab===id)b.style.background='#8bd8f1';nav.appendChild(b);});
   const content=el.querySelector('[data-content]');content.replaceChildren();
   const line=(t)=>{const p=document.createElement('p');p.textContent=String(t);p.style.overflowWrap='anywhere';content.appendChild(p);};
   const action=(title,fn,disabled=false)=>content.appendChild(mkButton(title,fn,disabled));
   if(ui.tab==='exam'){
     line('Los resultados se leen del expediente del caso. Una exploración cuesta '+examSeconds+' segundos de tiempo de atención.');
     const exams=[['Signos vitales',vital],['Exploración física',examination],['Antecedentes registrados',antecedents||source('Expediente')]];
     exams.forEach(([title,body])=>{
       action((ui.exam.includes(title)?'✓ ':'+ ')+title,()=>{
         if(!canStudy()||ui.exam.includes(title))return;
         ui.exam.push(title);costTime(examSeconds);
         const detail=body?body.slice(0,900):'Sin hallazgos adicionales documentados.';
         ui.notice=title+': '+detail;recordNote('Exploración',title,detail,'Documentado');
         if(runtimeScene._hhProgressUI)runtimeScene._hhProgressUI.examined=true;
         render();
       },ui.exam.includes(title)||!canStudy());
     });
     line(ui.notice||'Selecciona una exploración para leer lo que consta en la ficha.');
   }
   if(ui.tab==='lab'){
     line('Estudios basados en el laboratorio registrado. Cada solicitud cuesta '+labSeconds+' segundos; +5 puntos si hay resultado pertinente, o −'+(diff===3?10:5)+' si el caso no lo documenta.');
     studies.forEach(test=>{
       const already=tests.done.includes(test.id);
       action((already?'✓ ':'+ ')+test.name,()=>{
         if(!canStudy()||tests.done.includes(test.id))return;
         tests.done.push(test.id);costTime(labSeconds);
         if(test.useful)tests.bonus=(Number(tests.bonus)||0)+5;else tests.penalty=(Number(tests.penalty)||0)+(diff===3?10:5);
         recordNote('Prueba medica',test.name,test.result,test.useful?'Hallazgo documentado':'Sin resultado documentado');
         if(runtimeScene._hhProgressUI)runtimeScene._hhProgressUI.tested=true;
         render();
       },already||!canStudy());
       if(already)line('RESULTADO · '+test.result.slice(0,850));
     });
     line(`Estudios solicitados: ${tests.done.length} · Bonificación +${Number(tests.bonus)||0} · Penalización −${Number(tests.penalty)||0} puntos`);
     if(!source('Laboratorio'))line('Nota: este caso no contiene un apartado de laboratorio completo; únicamente se muestran resultados explícitos del expediente.');
   }
   if(ui.tab==='talk'){
     line('Las respuestas proceden exclusivamente de la ficha clínica; los datos no documentados se identifican como tales.');
     const talks=[['Motivo de consulta',source('Motivo de consulta')||fact.symptoms],['Antecedentes',antecedents||'No hay antecedentes adicionales documentados.'],['Alergias y medicación',Object.entries(record).filter(([k,v])=>/alerg|medicamentos?|tratamiento actual/i.test(k+' '+String(v))).map(([k,v])=>k+': '+v).join(' | ')||'No existe información específica suficiente para confirmar alergias o medicamentos adicionales.']];
     talks.forEach(([title,body])=>action((ui.talk.includes(title)?'✓ ':'+ ')+title,()=>{
       if(!canStudy()||ui.talk.includes(title))return;
       ui.talk.push(title);ui.notice=title+': '+String(body).slice(0,1100);
       recordNote('Entrevista',title,ui.notice,'Documentado');
       if(runtimeScene._hhProgressUI)runtimeScene._hhProgressUI.interviewed=true;
       render();
     },ui.talk.includes(title)||!canStudy()));
     line(ui.notice||'Selecciona un apartado para consultar los antecedentes disponibles.');
   }
   if(ui.tab==='treat'){
     line('La selección y firma real del tratamiento se realiza en la receta pixel art del juego, no desde este panel.');
     if(!st.answered)line('Primero completa el interrogatorio y responde el diagnóstico.');
     else{
       line('Diagnóstico documentado: '+fact.diagnosis);
       line('Plan educativo: '+fact.plan);
       line('Manejo o intervención: '+fact.medication);
       line(fact.clinicalNote);
       if(fact.urgent)line('⚠ Este caso requiere valoración urgente. No es una receta de alta domiciliaria.');
       line(st._hhRxDelivered&&st._hhRxDelivered[caseId]?'✓ Receta firmada y entregada.':st.selectedChoice===((game._clinicCases||[])[caseId]||[])[4]?'Completa y firma la receta pixel art para continuar.':'Diagnóstico incorrecto: revisa la retroalimentación antes de pasar al siguiente paciente.');
     }
   }
   if(ui.tab==='story'){
     line('Paciente: '+fact.name);
     line('Motivo registrado: '+(source('Motivo de consulta')||fact.symptoms));
     line('La historia se obtiene de la ficha y no añade antecedentes ficticios.');
   }
   if(ui.tab==='guide'){
     line('1. Abre el expediente y lee los signos. 2. Usa Exploración o Laboratorio para recabar datos. 3. En Medio/Difícil completa los cuatro bloques del interrogatorio. 4. Selecciona un diagnóstico. 5. Si aciertas, elige plan y medidas, firma y entrega la receta. 6. Continúa al paciente siguiente.');
     line('Las pruebas cuestan segundos en el contador ascendente. El cronómetro no avanza mientras firmas la receta o pausas el juego.');
   }
   if(ui.tab==='book'){
     [['Disnea','Sensación de dificultad para respirar.'],['Hiperglucemia','Glucosa elevada en sangre.'],['Gasometría','Prueba que evalúa pH y gases sanguíneos.'],['Hemograma','Recuento de componentes celulares de sangre.'],['Pielonefritis','Infección que afecta al riñón.'],['Trombosis','Formación de un coágulo en el interior de un vaso.']].forEach(([a,b])=>line(a+' — '+b));
   }
   if(ui.tab==='record'){
     line('Experiencia: '+(saved.xp||0)+' XP · Nivel '+(saved.level||1));
     line('Consultas registradas: '+(saved.history||[]).length);
     (saved.history||[]).slice(0,10).forEach(h=>line('Caso '+(h.caseId||h.patient)+' · '+(h.correct?'Correcto':'Incorrecto')+' · '+h.when));
   }
 }
 // No recrear controles en cada fotograma: esto conserva los clics.
 if(ui.panel){const d=el.querySelector('[data-status]');if(d)d.textContent=status;}
 if(!el._hhRendered||el._hhLastTab!==ui.tab||el._hhLastCase!==caseId||el._hhPanelWas!==ui.panel){
   el._hhRendered=true;el._hhLastTab=ui.tab;el._hhLastCase=caseId;el._hhPanelWas=ui.panel;render();
 }
 // Aunque se cierre la receta, no se permite abrir pruebas después de responder.
})();

};
gdjs.w_95pantalla_95juegoCode.userFunc0xf0d668 = function GDJSInlineCode(runtimeScene) {
// MedQuest: ampliación de jornadas y decisiones, sin escenas adicionales.
(function(){
if(typeof document==='undefined')return;
const game=runtimeScene.getGame(),st=game._clinic;
if(!st||st.scene!==runtimeScene){const stale=document.getElementById('hh-progression-root');if(stale)stale.remove();return;}
const key='hospital_h_progression_v2';
let p=game._hhProgression;
if(!p){try{p=JSON.parse(localStorage.getItem(key)||'null')}catch(e){};p=p||{credits:0,upgrades:{},specialty:'General',days:0,streak:0,best:0,survival:false,news:[],errors:[],visits:{},events:[]};game._hhProgression=p;}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(p))}catch(e){}};
const extra=game._hhMedical||{};
const x=game._hhEnhancements||game._hhExtra||null;
const idx=Number(st.index||0),caseId=(st.order||[])[idx]??idx;
const ui=runtimeScene._hhProgressUI||(runtimeScene._hhProgressUI={caseId:null,phase:0,stabilized:false,answered:false,tab:'triage',open:false,examined:false,interviewed:false,tested:false,patient:null,event:null,emergencyNoted:false});
const name='Paciente '+(Number(caseId)+1);
const upgrades=[['Equipo de exploración',120,'exam'],['Laboratorio rápido',150,'lab'],['Kit de estabilización',180,'kit']];
const notify=(msg)=>{const e=document.getElementById('hh-progression-toast')||document.createElement('div');e.id='hh-progression-toast';e.textContent=msg;e.style.cssText='position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#17343e;color:#ffe2a0;border:3px solid #b38c48;padding:10px 16px;z-index:2147483000;font:bold 14px monospace;max-width:70vw;text-align:center;pointer-events:none';document.body.appendChild(e);clearTimeout(e._t);e._t=setTimeout(()=>e.remove(),3200);};
if(ui.caseId!==caseId){
 ui.dayDone=false;ui.caseId=caseId;ui.phase=0;ui.stabilized=false;ui.answered=false;ui.examined=false;ui.interviewed=false;ui.tested=false;ui.emergencyNoted=false;ui.patient=name;
 p.visits[name]=(p.visits[name]||0)+1;
 const events=['Jornada tranquila','Aumento de consultas respiratorias','Escasez temporal de reactivos','Turno de alta demanda'];
 ui.event=events[Math.floor(Math.max(0,Number(p.days||0))%events.length)];
 if(p.visits[name]>1)notify(name+' regresa para una nueva consulta');
 save();
}
// Captura del diagnóstico; no altera las opciones ni la puntuación del sistema original.
if(st.answered&&!ui.answered){
 ui.answered=true;
 const good=Number(st.score||0)>Number(ui.startScore||0);
 if(good){p.credits+=20;p.streak++;p.best=Math.max(p.best,p.streak);}
 else{
   p.streak=0;
   const currentCase=game._clinicCases?.[caseId];
   const diagnosis=currentCase?.[Number(currentCase[4])+1];
   const explanation=currentCase?.[5];
   const lesson=[diagnosis?'Diagnóstico correcto: '+diagnosis+'.':'',explanation].filter(Boolean).join(' ');
   p.errors.unshift({patient:name,lesson:lesson||'Revisa el expediente y la retroalimentación de este caso.',at:new Date().toLocaleString()});
   p.errors=p.errors.slice(0,40);
 }
 if(ui.examined&&ui.interviewed&&ui.tested)p.credits+=10;
 if(good&&ui.stabilized)p.credits+=15;
 save();
}
if(!st.answered)ui.startScore=Number(st.score||0);
if(st.done&&!ui.dayDone){
 ui.dayDone=true;p.days++;
 const note='Jornada '+p.days+': '+(st.score||0)+' diagnósticos correctos, '+(st.wrong||0)+' errores. '+ui.event+'.';
 p.news.unshift(note);p.news=p.news.slice(0,15);
 if(p.survival){
   const patientCount=st.order?.length||0;
   const completed=patientCount>0&&Number(st.index)>=patientCount&&Number(st.attempted)>=patientCount;
   if(completed&&Number(st.wrong||0)===0){
     p.credits+=100;notify('Supervivencia superada: +100 créditos.');
   }else{
     p.survival=false;p.streak=0;
     notify(completed?'Supervivencia terminada: se registraron errores.':'Supervivencia terminada: quedaron pacientes sin atender.');
   }
 }
 save();
}
// El cierre solo se registra una vez por jornada. No reiniciar aqui mientras se procesa el ultimo cuadro.
const rootId='hh-progression-root';let root=document.getElementById(rootId);if(root&&root._caseId!==caseId){root.remove();root=null;ui.open=false;}
if(!root){root=document.createElement('div');root.id=rootId;root._caseId=caseId;root.style.cssText='position:fixed;top:219px;left:16px;z-index:2147482000;font:14px monospace;color:#f6e5bc';document.body.appendChild(root);}
if(root._scene!==runtimeScene){
 root._scene=runtimeScene;ui.open=false;
 const btn=document.createElement('button');
 btn.textContent='⚕ JORNADA';
 btn.style.cssText='background:#183944;color:#f5dc9b;border:3px solid #ac8644;padding:8px 13px;font:bold 13px monospace;cursor:pointer';
 root.appendChild(btn);
 const style=document.createElement('style');
 style.textContent=`
#hh-progression-root>[data-modal]{display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(900px,calc(100% - 24px));max-height:calc(100% - 24px);min-height:0;box-sizing:border-box;overflow:auto;overscroll-behavior:contain;background:#102c38;color:#f7e8c8;border:4px solid #ac8644;box-shadow:0 12px 36px #000b;padding:clamp(12px,3vw,24px);z-index:2147482500;font:14px/1.55 monospace}
#hh-progression-root .hh-jornada-header{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
#hh-progression-root :is(h2,h3){margin:0;line-height:1.25;color:#ffdfa0}
#hh-progression-root .hh-jornada-metrics{display:flex;flex-wrap:wrap;gap:6px 14px;margin:12px 0;padding:8px 10px;background:#173946}
#hh-progression-root .hh-jornada-tabs{display:flex;flex-wrap:wrap;gap:6px;border-bottom:1px solid #ac8644;padding-bottom:12px}
#hh-progression-root .hh-jornada-body{padding-top:12px}
#hh-progression-root [data-modal] button{border:2px solid #ac8644;background:#244652;color:#ffdfa0;font:700 13px/1.3 monospace;padding:8px 10px;cursor:pointer}
#hh-progression-root [data-modal] button:focus-visible{outline:2px solid #fff0b8;outline-offset:2px}
#hh-progression-root [data-modal] button[aria-pressed=true],#hh-progression-root [data-modal] button[data-current]{background:#ebc483;color:#182933;border-color:#ffdfa0}
#hh-progression-root [data-modal] button:disabled{cursor:default;opacity:.75}
#hh-progression-root .hh-jornada-card{background:#173946;border:1px solid #ac8644;padding:12px;margin:0 0 12px}
#hh-progression-root .hh-jornada-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,125px),1fr));gap:8px}
#hh-progression-root .hh-jornada-steps button{text-align:left;white-space:pre-line;min-height:55px}
#hh-progression-root .hh-jornada-copy{white-space:pre-wrap;line-height:1.5;margin:8px 0}
#hh-progression-root .hh-jornada-action{margin:4px 6px 4px 0}
@media(max-width:600px){#hh-progression-root>[data-modal]{max-height:calc(100dvh - 24px)}#hh-progression-root [data-modal] button{min-height:44px}}
 `;
 root.appendChild(style);
 const panel=document.createElement('div');
 panel.dataset.modal='';
 panel.setAttribute('role','dialog');
 panel.setAttribute('aria-label','Jornada');
 root.appendChild(panel);
 const close=()=>{ui.open=false;panel.style.display='none';};
 const render=()=>{
  panel.replaceChildren();
  const add=(tag,text,fn,parent=body)=>{
   const el=document.createElement(tag);
   if(text)el.textContent=text;
   if(tag==='button'){el.type='button';el.onclick=fn;el.className='hh-jornada-action';}
   else if(text&&tag==='div')el.className='hh-jornada-copy';
   parent.appendChild(el);
   return el;
  };
  const header=add('header','',null,panel);header.className='hh-jornada-header';
  add('h2','JORNADA',null,header);
  add('button','✕ Cerrar',close,header);
  const metrics=add('div','',null,panel);metrics.className='hh-jornada-metrics';
  for(const [label,value] of [['Créditos',p.credits],['Especialidad',p.specialty],['Mejor racha',p.best],['Jornadas',p.days]])add('span',label+': '+value,null,metrics);
  const nav=add('nav','',null,panel);nav.className='hh-jornada-tabs';nav.setAttribute('aria-label','Secciones de Jornada');
  for(const [tab,label] of Object.entries({triage:'Atención',upgrades:'Equipos',specialty:'Especialidad',survival:'Supervivencia',news:'Noticias',errors:'Aprendizaje'})){
   const tabButton=add('button',label,()=>{ui.tab=tab;render()},nav);
   tabButton.setAttribute('aria-pressed',String(ui.tab===tab));
  }
  const body=add('section','',null,panel);body.className='hh-jornada-body';
  if(ui.tab==='triage'){
   const card=add('div','',null,body);card.className='hh-jornada-card';
   add('h3',name,null,card);
   add('div',ui.event,null,card);
   if(st.answered||st.done){
    add('div',st.answered?'Caso atendido · Diagnóstico registrado. Continúa la atención desde el consultorio.':'Jornada finalizada.',null,card);
    const back=add('button','Volver al consultorio',close,card);back.dataset.current='';
   }else{
    const steps=[
     ['Entrevista',ui.interviewed,()=>{ui.interviewed=true;notify('Entrevista registrada');render();}],
     ['Exploración',ui.examined,()=>{ui.examined=true;notify('Exploración registrada');render();}],
     ['Laboratorio',ui.tested,()=>{ui.tested=true;notify('Prueba solicitada. Consulta los hallazgos en Herramientas médicas.');render();}],
     ['Diagnóstico',false,()=>{if(st.answered||st.done)return;close();st.view='diagnosis';st.panel=true;}]
    ];
    const current=steps.findIndex(([,done])=>!done);
    const progress=add('div','',null,body);progress.className='hh-jornada-steps';
    for(const [index,[label,done,action]] of steps.entries()){
     const isNext=index===current;
     const status=done?'✓ Completado':isNext?'Disponible':'Pendiente';
     const control=add('button',(index+1)+'. '+label+'\n'+status,action,progress);
     control.disabled=!isNext;
     if(isNext)control.dataset.current='';
    }
    add('div','Completa las tres primeras etapas antes de registrar el diagnóstico para recibir 10 créditos.');
    const urgent=!!(game._hhExtra?._emergency&&!game._hhExtra?._emergencyDone)||!!game._hhExtra?._patientCritical;
 if(urgent&&!ui.stabilized){add('div','🚨 EMERGENCIA · Intervención prioritaria. El kit otorga 8 segundos adicionales una sola vez por caso.');add('button','ESTABILIZAR PACIENTE',()=>{if(!p.upgrades.kit){notify('Desbloquea el kit de estabilización en EQUIPOS.');return;}if(game._hhExtra?._emergencyExpired){notify('Esta emergencia ya superó su límite: no se puede recuperar retroactivamente.');return;}ui.stabilized=true;st._hhEmergencyStabilized=st._hhEmergencyStabilized||{};st._hhEmergencyStabilized[caseId]=true;st.end+=8000;if(game._hhExtra&&game._hhExtra._emergency)game._hhExtra._start+=8000;notify('✓ Estabilización aplicada: +8 segundos. Continúa el diagnóstico.');render()})}else if(ui.stabilized){add('div','✓ Paciente estabilizado · intervención registrada.')}
    add('button','Guía de prioridad',()=>{notify('Triage: atiende primero los signos de mayor gravedad.');});
   }
  }
 if(ui.tab==='upgrades'){add('div','Mejoras permanentes: Exploración reduce de 5 a 3 s; Laboratorio reduce de 10 a 6 s; Kit permite estabilizar emergencias (+8 s, una vez).');upgrades.forEach(([label,cost,id])=>add('button',(p.upgrades[id]?'✓ ':'')+label+' · '+cost+' créditos',()=>{if(p.upgrades[id])return;if(p.credits<cost){notify('Créditos insuficientes');return;}p.credits-=cost;p.upgrades[id]=true;save();render()}));}
 if(ui.tab==='specialty'){add('div','Elige tu área de práctica. Perfil registrado para el cierre de jornada; no cambia la corrección clínica.');['General','Urgencias','Medicina interna','Pediatría'].forEach(n=>add('button',(p.specialty===n?'✓ ':'')+n,()=>{p.specialty=n;save();render()}));}
 if(ui.tab==='survival'){add('div','Supervivencia: completa la jornada sin errores para ganar 100 créditos adicionales. Se desactiva si fallas al cierre.');add('button',p.survival?'DESACTIVAR SUPERVIVENCIA':'ACTIVAR SUPERVIVENCIA',()=>{p.survival=!p.survival;save();render()});}
 if(ui.tab==='news'){add('h3','BOLETÍN DEL HOSPITAL');(p.news.length?p.news:['Las noticias aparecerán al completar una jornada.']).forEach(t=>add('div',t));}
 if(ui.tab==='errors'){add('h3','REPASO EDUCATIVO');(p.errors.length?p.errors.slice(0,12).map(e=>e.patient+' · '+e.lesson):['Sin errores registrados.']).forEach(t=>add('div',t));}
 };
 btn.onclick=()=>{if(ui.open){close();return;}ui.open=true;panel.style.display='block';render();};root._render=render;root._panel=panel;
}
if(ui.open&&root._panel?.style.display==='none'){root._panel.style.display='block';root._render()}
const attentionState=Boolean(st.answered||st.done);
if(ui.open&&root._attentionState!==attentionState){root._attentionState=attentionState;root._render();}
})();
};
gdjs.w_95pantalla_95juegoCode.userFunc0xf3d6a8 = function GDJSInlineCode(runtimeScene) {
// MedQuest: reacciones, misterios y contrarreloj extremo. Un solo panel, sin escenas nuevas.
(function(){
 if(typeof document==='undefined')return;
 const game=runtimeScene.getGame(),st=game._clinic;
 if(!st||st.scene!==runtimeScene)return;
 const rootId='hh-triple-expansion';
 let x=runtimeScene._hhTriple;
 if(!x){x=runtimeScene._hhTriple={index:-1,attempted:0,extreme:false,deadline:0,caseClues:[],reveal:0,open:false,tab:'mystery',notice:'',noticeUntil:0};}
 const now=Date.now(),idx=Number(st.index)||0,caseId=(st.order||[])[idx]??idx,patientCount=(st.order||[]).length||10;
 const mysterious=[1,3,4,6,8,10,12,14];
 const hhNames=["Apendicitis aguda", "Diabetes mellitus tipo 2", "Neumonía adquirida en la comunidad", "Pielonefritis aguda", "Migraña", "Crisis asmática", "Colecistitis aguda", "Síndrome coronario agudo", "Anemia ferropénica", "Dengue", "Nefropatía diabética", "Cetoacidosis diabética", "Exacerbación infecciosa de EPOC", "Insuficiencia cardiaca aguda descompensada", "Hipotiroidismo primario manifiesto por tiroidit", "Fibrilación auricular permanente", "Tromboembolismo pulmonar agudo", "Crisis aguda de gota en paciente", "Encefalopatía hepática grado II precipitada por", "Hemorragia digestiva alta por úlcera gástrica", "Cetoacidosis diabética", "Infarto agudo de miocardio", "Embolia pulmonar de rama lobar derecha", "Meningitis bacteriana meningocócica", "Pancreatitis aguda alcohólica", "Pielonefritis aguda derecha (infección urinaria", "Anemia megaloblástica por deficiencia de vitami", "Enfermedad de Graves (hipertiroidismo autoinmun", "Tuberculosis pulmonar", "Hepatotoxicidad por paracetamol (sobredosis esc"];
 const reactionLines=['¿Podré sentirme mejor, doctor?','Gracias por escucharme, me preocupan estos síntomas.','Me tranquiliza que me explique el siguiente paso.','Me duele; necesito saber qué sigue.'];
 const isMystery=mysterious.includes(idx);
 const clues=[
 ['Revisa si el síntoma apareció de forma repentina.','Compara los antecedentes con la exploración.','Descarta primero las causas de mayor gravedad.'],
 ['Observa la evolución de los síntomas.','Identifica el signo más característico.','Relaciona los hallazgos con las opciones del expediente.'],
 ['Pregunta por los factores de riesgo.','No te guíes solo por un síntoma aislado.','Contrasta la información con el laboratorio.']
 ];
 if(x.index!==idx){x.index=idx;x.reveal=0;x.caseClues=clues[idx%clues.length];x.notice='';}
 if(Number(st.attempted||0)>x.attempted){
   x.attempted=Number(st.attempted||0);
   const right=st.feedback==='CORRECTO';
   x.notice=right?'😊 ¡Paciente aliviado!':'😟 El paciente sigue preocupado';x.noticeUntil=now+3500;
 }
 if(x.extreme && !st.done && now>=x.deadline){
   st.done=true;st.finishedAt=now;st.panel=true;st.feedback='TIEMPO EXTREMO AGOTADO.';
   x.notice='⏰ ¡Tiempo extremo agotado!';x.noticeUntil=now+4500;
 }
 const remaining=x.extreme?Math.max(0,Math.ceil((x.deadline-now)/1000)):null;
 let root=document.getElementById(rootId);if(root&&root._caseId!==caseId){root.remove();root=null;x.open=false;}
 if(!root){
   root=document.createElement('div');root.id=rootId;root._caseId=caseId;
   root.style.cssText='position:fixed;left:16px;top:172px;z-index:2147483600;font-family:monospace;color:#fff3cf;pointer-events:none';
   root.innerHTML='<button data-open type="button" style="pointer-events:auto;background:#d7ad60;border:3px solid #523b25;color:#152b37;font:bold 13px monospace;padding:9px 12px;cursor:pointer;box-shadow:0 3px #18222a">🩺 CASOS Y DESAFÍOS</button><span data-reaction style="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);white-space:nowrap;background:#193445;border:2px solid #d7ad60;padding:6px 8px;display:none"></span><div data-modal style="display:none;position:fixed;inset:0;background:#081520d9;z-index:2147483601;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;pointer-events:auto"><section style="background:#1b394b;border:5px solid #d7ad60;box-shadow:inset 0 0 0 3px #4d7281;width:min(610px,95vw);max-height:83vh;overflow:auto;padding:17px;box-sizing:border-box"><header style="display:flex;justify-content:space-between;gap:12px;align-items:center"><strong style="font-size:19px">MedQuest · DESAFÍOS</strong><button data-close type="button">✕ Cerrar</button></header><p data-info></p><nav style="display:flex;flex-wrap:wrap;gap:8px"><button data-tab="mystery">🔎 Casos misteriosos</button><button data-tab="extreme">⏱ Contrarreloj extremo</button><button data-tab="expressions">🙂 Reacciones</button></nav><div data-content style="margin-top:15px;line-height:1.7"></div></section></div>';
   document.body.appendChild(root);
   const btnStyle='background:#d7ad60;color:#172d39;border:2px solid #ffe4a6;padding:8px 10px;margin:4px;font:bold 13px monospace;cursor:pointer';
   root.querySelectorAll('button:not([data-open])').forEach(b=>b.style.cssText=btnStyle);
   root.querySelector('[data-open]').onclick=()=>{x.open=true;render();};
   root.querySelector('[data-close]').onclick=()=>{x.open=false;render();};
   root.querySelector('[data-modal]').onclick=e=>{if(e.target===root.querySelector('[data-modal]')){x.open=false;render();}};
   root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{x.tab=b.dataset.tab;render();});
 }
 function render(){
   const modal=root.querySelector('[data-modal]');modal.style.display=x.open&&!st._hhRxOpen?'flex':'none';
   if(!x.open)return;
   root.querySelector('[data-info]').textContent='Paciente '+(idx+1)+'/'+patientCount+' · '+(isMystery?'CASO MISTERIOSO':'Caso regular')+' · '+(x.extreme?'EXTREMO: '+remaining+'s':'Tiempo normal');
   const c=root.querySelector('[data-content]');c.replaceChildren();
   const p=t=>{const el=document.createElement('p');el.textContent=t;c.appendChild(el);};
   const b=(t,fn)=>{const el=document.createElement('button');el.type='button';el.textContent=t;el.style.cssText='background:#d7ad60;color:#152b37;border:2px solid #ffe1a0;padding:10px;cursor:pointer;font:bold 14px monospace';el.onclick=fn;c.appendChild(el);};
   if(x.tab==='mystery'){
     p(isMystery?'Este paciente tiene un caso misterioso. Investiga antes de diagnosticar.':'Este paciente no tiene un caso misterioso. Algunos casos se activan durante la jornada.');
     if(isMystery){p('Pistas reveladas: '+x.reveal+'/3');x.caseClues.slice(0,x.reveal).forEach((t,i)=>p('Pista '+(i+1)+': '+t));
       if(!st.answered&&!st.done&&x.reveal<3)b('🔎 Investigar (+5 segundos)',()=>{if(x.extreme&&x.deadline-Date.now()<6000){p('No queda tiempo suficiente en modo extremo.');return;}st.startedAt-=5000;st._hhPatientStartedAt-=5000;if(x.extreme)x.deadline-=5000;x.reveal++;render();});
     }
   }else if(x.tab==='extreme'){
     p('Modo opcional: tienes 90 segundos para atender los 10 pacientes. Al agotarse, la jornada termina por tiempo.');
     p(x.extreme?'ACTIVADO · '+remaining+' segundos restantes':'DESACTIVADO · El cronómetro normal cuenta hacia arriba y resta puntos por demora.');
     if(!x.extreme&&!st.done&&Number(st.attempted||0)===0&&idx===0)b('⚡ Activar modo extremo',()=>{x.extreme=true;x.deadline=Date.now()+90000;st.end=x.deadline;x.notice='⚡ MODO EXTREMO ACTIVADO';x.noticeUntil=Date.now()+3500;render();});
     else if(!x.extreme)p('Solo se puede activar antes del primer diagnóstico.');
   }else{
     p('Las reacciones se muestran como indicadores visuales junto al consultorio, sin reemplazar ni alterar los sprites originales.');
     p('🙂 Paciente tranquilo · 😟 Diagnóstico incorrecto · 😊 Diagnóstico correcto · 🚨 Paciente crítico.');
   }
 }
 const reaction=root.querySelector('[data-reaction]');
 const critical=!!(game._hhExtra&&game._hhExtra._patientCritical&&!st.answered);
 const correct=st.answered&&st.feedback==='CORRECTO';
 const wrong=st.answered&&!correct;
 const delivered=!!((st._hhRxDelivered||{})[caseId]);
 const diagnosisName=hhNames[caseId]||'Caso clínico';
 const patientSays=critical?'🚨 Necesito ayuda, me siento peor.':wrong?'😟 No me siento mejor. ¿Podemos revisar el diagnóstico?':correct&&delivered?'😊 Gracias, doctor. Entendí las indicaciones.':correct?'🙂 Me alegra saber qué tengo. Falta mi receta.':reactionLines[caseId%reactionLines.length];
 const msg=critical?'🚨 Paciente crítico · atención prioritaria':(x.noticeUntil>now?x.notice:patientSays);
 reaction.textContent=msg;
 reaction.title='Paciente '+(idx+1)+' · '+diagnosisName;
 reaction.style.display=st.done||st._hhRxOpen||st.panel||runtimeScene._pauseActive?'none':'inline-block';
 reaction.style.maxWidth='min(73vw,690px)';reaction.style.whiteSpace='normal';reaction.style.textAlign='center';
 reaction.style.animation=wrong||critical?'hh-h-reaction-pulse .8s ease-in-out infinite':'none';
 if(!document.getElementById('hh-reaction-keyframes')){const css=document.createElement('style');css.id='hh-reaction-keyframes';css.textContent='@keyframes hh-h-reaction-pulse{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.035)}}';document.head.appendChild(css);}
 root.querySelector('[data-open]').textContent=x.extreme?'⏱ EXTREMO '+remaining+'s · CASOS':'🩺 CASOS Y DESAFÍOS';
 root.querySelector('[data-open]').style.display=st.done?'none':'inline-block';
 if(x.open){const inf=root.querySelector('[data-info]');if(inf)inf.textContent='Paciente '+(idx+1)+'/'+patientCount+' · '+(isMystery?'CASO MISTERIOSO':'Caso regular')+' · '+(x.extreme?'EXTREMO: '+remaining+'s':'Tiempo normal');}
})();
};
gdjs.w_95pantalla_95juegoCode.userFunc0xe41ea0 = function GDJSInlineCode(runtimeScene) {
"use strict";
(function(){
if(typeof document==='undefined')return;
const game=runtimeScene.getGame(),st=game._clinic,KEY='hospitalH_save_slots_v1';
if(!st||st.scene!==runtimeScene)return;
const slots=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}};
const keys=['hospitalH_progress_v1','hospitalH_extra_v2','hospital_h_progression_v2','hospital_h_medical_extension_v1'];
const snapshot=()=>{const stores={};for(const k of keys){try{stores[k]=localStorage.getItem(k)}catch(e){stores[k]=null}};const now=(runtimeScene._hospitalPause&&runtimeScene._hospitalPause.active)?runtimeScene._hospitalPause.started:Date.now();return {index:st.index,order:st.order,score:st.score,wrong:st.wrong,attempted:st.attempted,answered:st.answered,selectedChoice:st.selectedChoice,feedback:st.feedback,done:st.done,elapsedMs:Math.max(0,now-st.startedAt),patientElapsedMs:Math.max(0,now-(st._hhPatientStartedAt||now)),finishedElapsedMs:st.finishedAt?Math.max(0,st.finishedAt-st.startedAt):null,extraPatientElapsedMs:game._hhExtra?Math.max(0,now-(game._hhExtra._start||now)):null,extraEmergency:game._hhExtra?Boolean(game._hhExtra._emergency):false,extraEmergencyDone:game._hhExtra?Boolean(game._hhExtra._emergencyDone):false,extraEmergencyExpired:game._hhExtra?Boolean(game._hhExtra._emergencyExpired):false,tripleExtreme:runtimeScene._hhTriple?Boolean(runtimeScene._hhTriple.extreme):false,tripleRemainingMs:runtimeScene._hhTriple&&runtimeScene._hhTriple.extreme?Math.max(0,runtimeScene._hhTriple.deadline-now):null,_hhTimeEarned:st._hhTimeEarned,_hhTimeLost:st._hhTimeLost,_hhPatientScores:st._hhPatientScores,_hhRxDelivered:st._hhRxDelivered,_hhPrescriptionScores:st._hhPrescriptionScores,_hhMedicalTests:st._hhMedicalTests,_hhQuizDoneCase:st._hhQuizDoneCase,_hhQuizResults:st._hhQuizResults,_hhUnifiedPoints:st._hhUnifiedPoints,scoreJournal:game._hhExtra?{comboBonus:game._hhExtra._journalComboBonus||0,emergencyBonus:game._hhExtra._journalEmergencyBonus||0,emergencyPenalty:game._hhExtra._journalEmergencyPenalty||0,hintPenalty:game._hhExtra._journalHintPenalty||0,missionBonus:game._hhExtra._journalMissionBonus||0,journalBonus:game._hhExtra._journalBonus||0,journalHints:game._hhExtra._journalHints||0,journalPatients:game._hhExtra._journalPatients||0,journalCorrect:game._hhExtra._journalCorrect||0,journalErrors:game._hhExtra._journalErrors||0,journalMissions:game._hhExtra._journalMissions||[],combo:game._hhExtra._combo||0,hintUsed:Boolean(game._hhExtra._hintUsed),finalShown:Boolean(game._hhExtra._finalShown)}:null}};
if(game._hhRestore&&!runtimeScene._hhRestoreDone){const saved=game._hhRestore;runtimeScene._hhRestoreDone=true;game._hhRestore=null;
if(saved.clinic){const c=saved.clinic;for(const k of ['index','order','score','wrong','attempted','answered','selectedChoice','feedback','done','_hhTimeEarned','_hhTimeLost','_hhPatientScores','_hhUnifiedPoints','_hhRxDelivered','_hhPrescriptionScores','_hhMedicalTests','_hhQuizDoneCase','_hhQuizResults'])if(c[k]!==undefined)st[k]=c[k];
 const now=Date.now();st.startedAt=now-Math.max(0,Number(c.finishedElapsedMs??c.elapsedMs)||0);st._hhPatientStartedAt=now-Math.max(0,Number(c.patientElapsedMs)||0);st.end=Infinity;st.finishedAt=st.done?now:null;
 if(c._hhTimeEarned===undefined)st._hhTimeEarned=(Number(c.score)||0)*100;
 if(c._hhTimeLost===undefined)st._hhTimeLost=0;
 st._hhPatientScores=st._hhPatientScores||{};st._hhRxDelivered=st._hhRxDelivered||{};st._hhPrescriptionScores=st._hhPrescriptionScores||{};st._hhMedicalTests=st._hhMedicalTests||{};
 st._hhRxOpen=false;st._hhRxLastClock=now;st.panel=false;st.view='diagnosis';st.prev=false;st._hhTimeRule='asc-v1';
 st._hhTrackedAttempts=Number(st.attempted)||0;st._hhTrackedScore=Number(st.score)||0;
 if(runtimeScene._hhMedicalUI)runtimeScene._hhMedicalUI.lastAnswer=st.answered?st.index:-1;
 if(game._hhExtra){
  const extra=game._hhExtra,j=c.scoreJournal||null;
  extra._lastAttempt=Number(st.attempted)||0;extra._lastScore=Number(st.score)||0;extra._lastIndex=st.index;
  extra._start=now-Math.max(0,Number(c.extraPatientElapsedMs)||0);
  extra._emergency=Boolean(c.extraEmergency);extra._emergencyDone=Boolean(c.extraEmergencyDone);extra._emergencyExpired=Boolean(c.extraEmergencyExpired);
  extra._journalPatients=j?Number(j.journalPatients)||0:Number(st.attempted)||0;
  extra._journalCorrect=j?Number(j.journalCorrect)||0:Number(st.score)||0;
  extra._journalErrors=j?Number(j.journalErrors)||0:Number(st.wrong)||0;
  extra._journalBonus=j?Number(j.journalBonus)||0:0;
  extra._journalHints=j?Number(j.journalHints)||0:0;
  extra._journalMissions=j&&Array.isArray(j.journalMissions)?j.journalMissions:[];
  extra._journalComboBonus=j?Number(j.comboBonus)||0:0;
  extra._journalEmergencyBonus=j?Number(j.emergencyBonus)||0:0;
  extra._journalEmergencyPenalty=j?Number(j.emergencyPenalty)||0:0;
  extra._journalHintPenalty=j?Number(j.hintPenalty)||0:0;
  extra._journalMissionBonus=j?Number(j.missionBonus)||0:0;
  extra._combo=j?Number(j.combo)||0:0;
  extra._hintUsed=j?Boolean(j.hintUsed):false;
  extra._finalShown=j?Boolean(j.finalShown):Boolean(st.done);
  // Migración conservadora: reconstruye los combos de diagnósticos en guardados anteriores.
  if(!j){let streak=0;for(let q=0;q<Math.min(Number(st.attempted)||0,(st.order||[]).length);q++){
    const p=(st._hhPatientScores||{})[st.order[q]];
    if(p&&p.correct){streak++;const multiplier=extra.challenge?1:Math.min(5,1+Math.floor(streak/3));extra._journalComboBonus+=(Number(p.points)||0)*(multiplier-1);}else streak=0;
  }extra._combo=streak;}
  if(typeof game._hhUnifiedScore==='function')game._hhUnifiedScore();
 }
 if(runtimeScene._hhTriple){runtimeScene._hhTriple.index=-1;runtimeScene._hhTriple.extreme=Boolean(c.tripleExtreme);runtimeScene._hhTriple.deadline=now+Math.max(0,Number(c.tripleRemainingMs)||0);runtimeScene._hhTriple.attempted=Number(st.attempted)||0;}
 }

}
const hasClearedEasy=slot=>slot?.easyCleared===true||(Number(slot?.difficulty)===1&&slot.clinic?.done===true&&slot.clinic.order?.length>0&&slot.clinic.index>=slot.clinic.order.length);
function save(){const idx=game._hhSlot;if(!Number.isInteger(idx)||idx<0)return false;const a=slots();if(!a[idx])return false;const c=snapshot();const difficulty=Number(game.getVariables().get('Dificultad').getAsNumber())||1;const alreadyUnlocked=hasClearedEasy(a[idx]);const unlockedNow=!alreadyUnlocked&&hasClearedEasy({difficulty,clinic:c});if(alreadyUnlocked||unlockedNow)a[idx].easyCleared=true;a[idx].clinic=c;a[idx].stores={};for(const k of keys){try{a[idx].stores[k]=localStorage.getItem(k)}catch(e){a[idx].stores[k]=null}}a[idx].difficulty=difficulty;a[idx].updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(a));if(unlockedNow)st._hhEasyUnlockedNow=true;return true}catch(e){return false}}
let root=document.getElementById('hh-save-hud-v1');if(!root){root=document.createElement('div');root.id='hh-save-hud-v1';root.style.cssText='position:fixed;right:12px;top:12px;z-index:2147483500;pointer-events:auto;font-family:monospace';root.innerHTML='<button type="button" style="background:#193c52;color:#ffe2a1;border:3px solid #d4aa62;padding:8px 12px;font:bold 12px monospace;cursor:pointer">▣ GUARDAR</button><span style="display:none;background:#18384b;color:#fff0b8;padding:6px;border:2px solid #d4aa62;margin-left:6px;font-size:12px"></span>';document.body.appendChild(root);root.querySelector('button').onclick=()=>{const ok=save();const msg=root.querySelector('span');msg.textContent=ok?'✓ Partida guardada':'Primero crea una partida desde Inicio';msg.style.display='inline-block';root._messageAt=Date.now()};}
if(root._messageAt&&Date.now()-root._messageAt>2300)root.querySelector('span').style.display='none';
const signature=[st.index,st.answered,st.done,st.score,st.wrong,st._hhTimeEarned,st._hhUnifiedPoints,(st._hhRxDelivered||{})[(st.order||[])[st.index]]].join('|');if(runtimeScene._hhSaveSignature!==signature||(!st.done&&Date.now()-(runtimeScene._hhLastAutoSave||0)>15000)){runtimeScene._hhSaveSignature=signature;runtimeScene._hhLastAutoSave=Date.now();save()}

runtimeScene._hhFinishSave=save;
})();
};
gdjs.w_95pantalla_95juegoCode.userFunc0xa438a0 = function GDJSInlineCode(runtimeScene) {
// MedQuest · Interrogatorio por caso (solo Medio y Dificil).
(function(){
if(typeof document==='undefined')return;
const game=runtimeScene.getGame(),st=game._clinic;
const old=document.getElementById('hh-interrogatorio-caso-v1');
const shadeId='hh-interrogatorio-fondo-v2';
const buttons=['NewSprite','NewSprite2','NewSprite3'];
function showConsultButtons(show){
 if(!show){
  if(!runtimeScene._hhQuizOriginalButtons)return;
  for(const name of buttons){const o=runtimeScene.getObjects(name)[0];if(o)o.hide(!runtimeScene._hhQuizOriginalButtons[name]);}
  runtimeScene._hhQuizOriginalButtons=null;
  return;
 }
 if(!runtimeScene._hhQuizOriginalButtons){
  runtimeScene._hhQuizOriginalButtons={};
  for(const name of buttons){const o=runtimeScene.getObjects(name)[0];if(o)runtimeScene._hhQuizOriginalButtons[name]=o.isVisible();}
 }
 for(const name of buttons){const o=runtimeScene.getObjects(name)[0];if(o)o.hide();}
}
function cleanQuiz(){
 const boxNow=document.getElementById('hh-interrogatorio-caso-v1');if(boxNow)boxNow.remove();
 const shade=document.getElementById(shadeId);if(shade)shade.remove();
 showConsultButtons(false);
}
runtimeScene._hhDestroyQuiz=cleanQuiz;
if(runtimeScene._hhLeavingClinic||!st||st.scene!==runtimeScene){cleanQuiz();return;}
const difficulty=Math.max(1,Math.min(3,game.getVariables().get('Dificultad').getAsNumber()||1));
const caseId=(st.order||[])[st.index];
const BANK={"10":{"name":"Gloria Andrade","diagnosis":"Nefropatía diabética con enfermedad renal crónica G3b A3","blocks":[{"title":"A · Síntoma principal","options":["¿Cuánto tiempo lleva con la diabetes, cómo han estado sus glucosas y su presión el último año, y sigue fumando?","¿Ha tenido ardor al orinar, fiebre o infecciones urinarias repetidas?","¿Toma antiinflamatorios o algún remedio de herbolario con frecuencia?","¿Ha tenido episodios de orina roja con dolor intenso en el costado?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["La proteinuria de 850 mg/g con TFGe de 34 la sitúan en ERC categoría G3b A3.","La HbA1c de 8.9 % confirma un control glucémico deficiente y explica el avance del daño.","El potasio de 4.9 obliga a vigilarlo si se intensifica el bloqueo del sistema renina-angiotensina.","La hemoglobina de 10.4 indica anemia por sangrado digestivo oculto y pide endoscopia inmediata."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Reviso fondo de ojo, edema, peso y presión, y busco datos de sobrecarga de volumen.","Palpo pulsos periféricos y ausculto en busca de soplos abdominales.","Palpo las fosas renales y busco globo vesical.","Busco petequias, adenopatías y esplenomegalia."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Ha tenido falta de aire al acostarse, ha bajado la cantidad de orina o siente palpitaciones?","¿Ha notado náusea, comezón en la piel o calambres musculares?","¿Está tomando el losartán todos los días o ha dejado el tratamiento?","¿Ha tenido fiebre con escalofríos y dolor en un costado de la espalda?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Llevo tres semanas con las piernas hinchadas y la orina sale con espuma. Estoy más cansada que antes y la presión me ha salido alta en la farmacia.»","Diabetes mellitus tipo 2 de 14 años de evolución, hipertensión arterial de 10 años. Tratamiento actual: metformina 850 mg cada 12 h, glibenclamida 5 mg cada 24 h y losartán 50 mg cada 24 h, que toma de forma irregular. Tabaquismo activo de 20 cigarrillos al día. Retinopatía diabética no proliferativa documentada hace dos años.","TA 158/94 mmHg · FC 82 lpm · FR 18 rpm · T 36.4 °C · SpO₂ 97 %. Edema bimaleolar con fóvea hasta tercio medio de la pierna. Peso actual 84 kg, hace un mes 80 kg. Fondo de ojo: microaneurismas y exudados duros. Pulsos pedios presentes, sin soplos abdominales. Sin datos de sobrecarga pulmonar.","Glucosa 186 mg/dL (70–110) · HbA1c 8.9 % (<7.0) · Creatinina 1.8 mg/dL (0.6–1.1) · Urea 62 mg/dL (15–40) · TFGe 34 mL/min/1.73 m² (>90) · Potasio 4.9 mEq/L (3.5–5.1) · Sodio 136 mEq/L (135–145) · Bicarbonato 21 mEq/L (22–26) · Hemoglobina 10.4 g/dL (12–16) · Albúmina 3.4 g/dL (3.5–5.0) · LDL 142 mg/dL (<100) · Relación albúmina/creatinina en orina 850 mg/g (<30) · Sedimento urinario sin hematuria ni leucocitos."]},"11":{"name":"Jonathan Ruiz","diagnosis":"Cetoacidosis diabética desencadenada por infección y omisión de insulina","blocks":[{"title":"A · Síntoma principal","options":["¿Dejó de aplicarse la insulina y ha tenido fiebre, infección o vómito en los últimos días?","¿Cuánta insulina se aplicó ayer y en qué horarios?","¿Ha comido o bebido líquidos con azúcar en las últimas horas?","¿Ha tenido episodios de sudoración y temblor que mejoran al comer?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["Acidosis metabólica con anión gap elevado y cetonas de 5.8: es una cetoacidosis diabética.","El sodio de 132 refleja deshidratación hipertónica y se corrige con la glucemia.","El leucocito de 14 200 puede ser respuesta al estrés y a la cetosis, no necesariamente infección.","El pH de 7.12 con bicarbonato de 8 corresponde a una acidosis respiratoria por hipoventilación."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Valoro grado de deshidratación, respiración de Kussmaul, estado de alerta y signos de choque.","Busco foco infeccioso: faringe, tórax, piel, vías urinarias y pies.","Palpo el abdomen buscando defensa o irritación peritoneal.","Busco rigidez de nuca y signos meníngeos antes de cualquier otra maniobra."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["El potasio está en 3.2: hay que reponerlo antes de iniciar la insulina.","¿Orina menos que antes y tiene la presión baja al incorporarse?","¿Toma algún medicamento que eleve la glucosa, como esteroides?","¿Ha tenido dolor torácico opresivo con sudoración en las últimas horas?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Tengo tres días con gripa y dejé de ponerme la insulina porque no comía. Ahora tengo mucha sed, orino cada rato, me duele la panza y respiro raro. Mi novia dice que huelo a manzana.»","Diabetes mellitus tipo 1 diagnosticada a los 13 años. Tratamiento: insulina glargina 22 UI cada 24 h y aspartato 8 UI con cada comida. Suspendió ambas dosis hace tres días por un cuadro gripal y fiebre, porque «no estaba comiendo». Sin ingresos previos por descompensación. Consumo ocasional de alcohol.","TA 102/64 mmHg · FC 118 lpm · FR 28 rpm con respiración de Kussmaul · T 37.9 °C · SpO₂ 98 % · Peso 68 kg (habitual 72 kg). Mucosas secas, llenado capilar de 3 segundos, aliento cetónico, abdomen con dolor difuso sin defensa, sensorio alerta pero somnoliento.","Glucosa 512 mg/dL (70–110) · pH 7.12 (7.35–7.45) · Bicarbonato 8 mEq/L (22–26) · pCO₂ 22 mmHg (35–45) · Anión gap 24 mEq/L (8–12) · Cetonas en sangre 5.8 mmol/L (<0.6) · Potasio 3.2 mEq/L (3.5–5.1) · Sodio 132 mEq/L (135–145) · Cloro 100 mEq/L (98–107) · Creatinina 1.3 mg/dL (0.7–1.2) · Osmolalidad 296 mOsm/kg (275–295) · Leucocitos 14 200/µL (4500–11 000) · HbA1c 12.4 % (<7.0)."]},"12":{"name":"Ricardo Nava","diagnosis":"Exacerbación infecciosa de EPOC con acidosis respiratoria agudizada","blocks":[{"title":"A · Síntoma principal","options":["¿Cuántas exacerbaciones ha tenido en el último año, ha estado hospitalizado por esto y sigue fumando?","¿Toma los inhaladores todos los días y cómo usa el dispositivo de rescate?","¿Ha requerido ventilación no invasiva o ingreso a terapia intensiva en alguna ocasión?","¿Tuvo asma o rinitis alérgica en la infancia y las sibilancias empezaron antes de los 40 años?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["El pH de 7.34 con pCO₂ de 52 y bicarbonato de 28 es una acidosis respiratoria crónica agudizada.","La leucocitosis con neutrofilia y la PCR de 68 apoyan un desencadenante bacteriano.","La radiografía sin infiltrados permite descartar neumonía como causa de la descompensación.","El pO₂ de 56 con saturación de 88 % corresponde a insuficiencia cardiaca y exige proBNP urgente."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Valoro uso de músculos accesorios, capacidad de decir frases, cianosis, saturación y estado de alerta.","Ausculto buscando sibilancias y espiración prolongada, y comparo ambos hemitórax.","Mido presión, frecuencia cardiaca y temperatura, y busco signos de sepsis.","Busco matidez a la percusión, crepitantes localizados y soplo tubárico."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Está somnoliento o confundido, y la saturación no sube a pesar del broncodilatador?","¿Ha tenido que dormir sentado porque se ahoga al acostarse, o se le hinchan los tobillos?","¿Tiene al día las vacunas contra influenza y neumococo?","¿Ha tenido dolor torácico opresivo con sudoración o hinchazón asimétrica de una pierna?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Llevo cinco días con más tos, la flema se puso verde y espesa, y hoy no puedo subir a mi casa sin pararme a descansar. Estoy usando el inhalador de rescate cada hora y no me compone.»","Enfermedad pulmonar obstructiva crónica diagnosticada hace 8 años, FEV1 de 42 % del predicho, fenotipo agudizador: dos exacerbaciones en el último año, una de ellas con hospitalización. Tratamiento: indacaterol/glicopirronio 110/50 µg cada 24 h, budesónida 400 µg cada 12 h y salbutamol de rescate. Tabaquismo de 45 paquetes-año, fumador activo. Hipertensión arterial en tratamiento con amlodipino 5 mg cada 24 h. Nunca ha usado oxígeno domiciliario.","TA 132/80 mmHg · FC 104 lpm · FR 28 rpm · T 38.1 °C · SpO₂ 88 % al aire. Tórax hiperinsuflado, espiración prolongada con sibilancias difusas, tiraje subcostal y uso de músculos accesorios, habla en frases cortas, cianosis labial leve. Sin ingurgitación yugular, sin edema de tobillos, sin galope.","Leucocitos 13 800/µL (4500–11 000) con 82 % neutrófilos · PCR 68 mg/L (<5) · pH 7.34 (7.35–7.45) · pCO₂ 52 mmHg (35–45) · pO₂ 56 mmHg (80–100) · Bicarbonato 28 mEq/L (22–26) · Hemoglobina 15.8 g/dL (13–17) · Radiografía de tórax con hiperinsuflación y sin infiltrados · ProBNP 320 pg/mL (<300 para su edad)."]},"13":{"name":"Alfonso Cárdenas","diagnosis":"Insuficiencia cardiaca aguda descompensada con fracción de eyección reducida y perfil congestivo","blocks":[{"title":"A · Síntoma principal","options":["¿Ha abandonado la dieta baja en sal, ha dejado algún medicamento o ha tenido fiebre o dolor torácico estos días?","¿Cuánto pesa cada mañana y cuántas almohadas necesita para dormir?","¿Sigue tomando el sacubitrilo/valsartán, el carvedilol y la espironolactona, o los suspendió por sentirse mareado?","¿Ha tenido fiebre con esputo purulento y dolor en un costado al respirar?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["El NT-proBNP de 4 200 con congestión clínica confirma descompensación, y la creatinina de 1.5 es probablemente congestiva.","La troponina negativa en dos muestras permite descartar un síndrome coronario agudo como desencadenante.","El sodio de 133 indica activación neurohormonal y es marcador de peor pronóstico.","El NT-proBNP tan alto indica insuficiencia renal avanzada y no tiene relación con el corazón."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Busco ingurgitación yugular, reflujo hepatoyugular, tercer ruido, estertores y edema, y valoro frialdad y perfusión.","Ausculto ambos campos pulmonares y percuto buscando derrame pleural.","Mido peso, presión arterial, frecuencia cardiaca y saturación, y reviso la diuresis.","Busco sibilancias espiratorias difusas y espiración prolongada con hiperinsuflación."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Orina mucho menos, tiene la presión en 98/62 con extremidades frías o el potasio ha subido?","¿Ha tenido palpitaciones rápidas o se ha sentido desmayar?","¿Toma antiinflamatorios por la artrosis o ha aumentado la ingesta de líquidos?","¿Ha tenido fiebre alta con escalofríos y dolor lumbar en los últimos días?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Llevo una semana con las piernas más hinchadas, me despierto ahogado a media noche y ya no aguanto acostado. Subí cuatro kilos de peso.»","Insuficiencia cardiaca con fracción de eyección de 32 % documentada por ecocardiograma hace cuatro meses, de origen isquémico. Fibrilación auricular permanente, hipertensión arterial y diabetes tipo 2. Tratamiento: carvedilol 6.25 mg cada 12 h, sacubitrilo/valsartán 49/51 mg cada 12 h, espironolactona 25 mg cada 24 h, empagliflozina 10 mg cada 24 h y furosemida 40 mg cada 24 h. Dos ingresos por descompensación en seis meses. En las fiestas familiares abandonó la restricción de sal.","TA 98/62 mmHg · FC 96 lpm irregular · FR 26 rpm · SpO₂ 90 % · T 36.6 °C. Ingurgitación yugular a 45°, estertores bibasales hasta campos medios, edema con fóvea hasta la rodilla, galope con tercer ruido, extremidades frías. Peso 82 kg (basal 78 kg).","NT-proBNP 4 200 pg/mL (<125 para su edad) · Creatinina 1.5 mg/dL (basal 1.3) · Potasio 4.6 mEq/L · Sodio 133 mEq/L · Hemoglobina 12.0 g/dL · TSH 2.1 mUI/L · Glucosa 168 mg/dL · HbA1c 8.1 % · Lactato 1.8 mmol/L · Troponina ultrasensible negativa en dos muestras seriadas · Radiografía con congestión hiliar y derrame bilateral."]},"14":{"name":"Verónica Salas","diagnosis":"Hipotiroidismo primario manifiesto por tiroiditis de Hashimoto, con abandono del tratamiento","blocks":[{"title":"A · Síntoma principal","options":["¿Suspendió la levotiroxina y desde cuándo? ¿Toma hierro, calcio o antiácidos cerca de la dosis?","¿Cuánto peso ha ganado y en qué periodo?","¿Tiene familiares con enfermedad tiroidea y le han hecho biopsia o ultrasonido del bocio?","¿Ha tenido temblor, palpitaciones, intolerancia al calor y diarrea en los últimos meses?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["TSH de 38 con T4 libre de 0.42 define hipotiroidismo primario manifiesto, no subclínico.","La CPK de 420 y el colesterol de 268 son consecuencia del hipotiroidismo y deben reevaluarse al corregirlo.","Los anticuerpos anti-TPO positivos confirman el origen autoinmune del hipotiroidismo.","La hemoglobina de 11.6 obliga a transfundir antes de iniciar cualquier tratamiento."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Palpo la glándula tiroides, busco bocio o nódulos y exploro el reflejo aquiliano.","Busco piel seca, edema periorbitario, macroglosia y voz ronca.","Ausculto el corazón y busco derrame pericárdico o signos de insuficiencia cardiaca.","Busco exoftalmos, retracción palpebral y temblor fino de las manos extendidas."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Tiene dolor torácico, desmayos o se ahoga al caminar, y desde cuándo está sin tratamiento?","¿Está o podría estar embarazada?","¿Toma anticonceptivos con estrógenos o algún suplemento con yodo?","¿Ha tenido fiebre, sudoración nocturna y ganglios inflamados que no se quitan?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Me siento lenta, tengo frío todo el tiempo, se me cae el pelo y subí seis kilos sin comer más. Y estoy estreñida.»","Tiroiditis de Hashimoto diagnosticada hace tres años, con levotiroxina 100 µg cada 24 h. Abandonó el tratamiento hace cuatro meses porque se sentía «bien». Dislipidemia sin tratamiento. Madre y hermana con hipotiroidismo. Sin cardiopatía conocida.","FC 54 lpm · TA 128/84 mmHg · T 36.0 °C · Peso 68 kg (62 kg hace seis meses) · Talla 1.62 m. Piel seca y fría, edema periorbitario, macroglosia leve, voz ronca, bocio difuso no doloroso, reflejo aquiliano con relajación lenta. Sin soplo, sin galope, sin edema de miembros inferiores.","TSH 38 mUI/L (0.4–4.0) · T4 libre 0.42 ng/dL (0.8–1.8) · Anticuerpos anti-TPO >600 UI/mL (<35) · Colesterol total 268 mg/dL (<200) · LDL 176 mg/dL (<100) · CPK 420 U/L (30–200) · Hemoglobina 11.6 g/dL (12–16) con VCM de 88 fL · Sodio 135 mEq/L · Creatinina 1.0 mg/dL · Glucosa 92 mg/dL · Electrocardiograma con bradicardia sinusal y voltajes normales."]},"15":{"name":"Emilio Fuentes","diagnosis":"Fibrilación auricular permanente con indicación de anticoagulación oral y riesgo embólico alto","blocks":[{"title":"A · Síntoma principal","options":["¿Cuál es su peso actual, cuántos años tiene y ha tenido caídas, sangrados digestivos o hemorragias recientes?","¿Qué INR le han encontrado en los últimos meses y cada cuánto se lo miden?","¿Toma aspirina, antiinflamatorios o algún otro medicamento que aumente el sangrado?","¿Ha tenido episodios de palpitaciones que empiezan y terminan solos en pocas horas?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["Con 83 años, 57 kg y creatinina de 1.6 cumple al menos dos criterios de ajuste y requiere dosis reducida.","La depuración de 28 mL/min obliga a revisar la función renal con frecuencia por el riesgo de acumulación.","El INR de 1.6 indica que la warfarina no está protegiendo en este momento.","La hemoglobina de 12.4 demuestra sangrado crónico y contraindica la anticoagulación."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Busco sangrado oculto, equimosis, melena y datos de fragilidad, y reviso el riesgo de caída.","Ausculto el corazón y confirmo el ritmo irregular sin soplos nuevos.","Mido presión arterial y reviso si hay edema o datos de insuficiencia cardiaca.","Busco soplo carotídeo y soplos abdominales antes de decidir el anticoagulante."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Ha tenido heces negras, vómito con sangre, caída con golpe en la cabeza o confusión súbita?","¿Tiene posibilidad de tomarse una pastilla dos veces al día todos los días?","¿Consume alcohol con frecuencia o tiene problemas de memoria?","¿Ha notado hinchazón y dolor de una pierna en las últimas semanas?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Vengo porque mi hija leyó que hay medicamentos más cómodos que el Sintrom, sin tantos análisis. Y a veces se me olvida la pastilla.»","Fibrilación auricular permanente de seis años, hipertensión arterial, enfermedad renal crónica G3b y diabetes tipo 2 sin complicaciones. Anticoagulado con warfarina 5 mg cada 24 h con INR inestable: dos valores subterapéuticos y uno supraterapéutico en los últimos seis meses. Peso 57 kg. Sin sangrados previos ni caídas recientes. CHA₂DS₂-VASc de 5, HAS-BLED de 3.","TA 142/86 mmHg · FC 88 lpm irregular · FR 18 rpm · SpO₂ 96 % · T 36.5 °C · Peso 57 kg, talla 1.64 m. Pulso irregular sin déficit, sin soplos nuevos, sin edemas, sin equimosis ni sangrado activo. Fuerza y marcha conservadas, sin datos de caída reciente.","Creatinina 1.6 mg/dL (0.7–1.2) · Depuración de creatinina estimada 28 mL/min/1.73 m² (>60) · Hemoglobina 12.4 g/dL · Plaquetas 210 000/µL · INR 1.6 (inestable) · Albúmina 3.8 g/dL · ALT 24 U/L · TSH 2.4 mUI/L · HbA1c 7.4 %."]},"16":{"name":"Norma Escobedo","diagnosis":"Tromboembolismo pulmonar agudo con trombosis venosa profunda, de riesgo intermedio-bajo","blocks":[{"title":"A · Síntoma principal","options":["¿Cuántos días lleva de la cirugía, recibió profilaxis y tiene antecedente de trombosis o cáncer?","¿Cuánto tiempo estuvo inmovilizada después de la operación?","¿Toma anticonceptivos, terapia hormonal o ha viajado sentada muchas horas?","¿Ha tenido tos con flema verde y fiebre en los últimos días?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["El dímero D muy elevado con hipoxemia y defecto de repleción en la angiotomografía confirman tromboembolismo pulmonar.","La alcalosis respiratoria con pCO₂ de 30 es la compensación esperada de la hipoxemia y la hiperventilación.","La depuración de 25 mL/min condiciona la elección y la dosis del anticoagulante.","El dímero D elevado es inespecífico, pero la troponina de 32 ng/L descarta cualquier repercusión cardiaca."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Comparo ambas pantorrillas, valoro perfusión, presión arterial y signos de disfunción ventricular derecha.","Ausculto los campos pulmonares y busco sibilancias o crepitantes.","Mido saturación, frecuencia respiratoria y cardiaca y busco signos de choque.","Busco signos de consolidación con matidez, soplo tubárico y frémito aumentado."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Está hipotensa, muy taquicárdica o con el sensorio alterado, o el ventrículo derecho está dilatado en el ecocardiograma?","¿Tiene cáncer activo en tratamiento, o ha tenido sangrado digestivo o cerebral previo?","¿Hay antecedente familiar de trombosis o ha tenido trombosis previa?","¿Ha tenido fiebre con escalofríos y dolor en el costado de la espalda?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Desde ayer me falta el aire de repente y me duele aquí, del lado derecho, al respirar hondo. También se me hinchó la pantorrilla derecha y la siento caliente.»","Artroplastia total de rodilla derecha hace nueve días, con profilaxis suspendida al egreso. Obesidad (IMC 34), hipertensión arterial tratada con amlodipino y enfermedad renal crónica G4 en seguimiento por nefrología. Sin episodios previos de trombosis. No usa estrógenos.","TA 118/70 mmHg · FC 112 lpm · FR 28 rpm · T 37.2 °C · SpO₂ 89 % al aire. Pantorrilla derecha 3 cm mayor que la izquierda, con empastamiento y calor, sin eritema extenso. Sin sibilancias, sin crepitantes, sin ingurgitación yugular. Peso 84 kg.","Dímero D 4 800 ng/mL (<500) · Gasometría: pH 7.46, pO₂ 58 mmHg, pCO₂ 30 mmHg, bicarbonato 21 mEq/L · Lactato 2.2 mmol/L · Troponina ultrasensible 32 ng/L (valor normal según el ensayo) · Creatinina 2.4 mg/dL (0.6–1.1) · Depuración estimada 25 mL/min/1.73 m² · Plaquetas 230 000/µL · Hemoglobina 11.8 g/dL · Angiotomografía pulmonar: defecto de repleción en ramas lobares derechas."]},"17":{"name":"Aurelio Prieto","diagnosis":"Crisis aguda de gota en paciente con enfermedad renal crónica G4","blocks":[{"title":"A · Síntoma principal","options":["¿Cuántas crisis ha tenido este año, toma alopurinol y con qué regularidad, y ha comido mariscos o bebido alcohol?","¿Toma diuréticos y ha cambiado la dosis recientemente?","¿Ha tenido fiebre, heridas en el pie o inyecciones recientes en la articulación?","¿Ha tenido rigidez matutina de más de una hora en manos y muñecas?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["Cristales con birrefringencia negativa en un paciente con hiperuricemia y tofos confirman gota, no artritis séptica.","La PCR de 82 y los leucocitos de 12 400 son esperables en la crisis y no implican infección.","La TFGe de 22 condiciona la elección y la dosis del antiinflamatorio.","El ácido úrico de 9.8 demuestra que la crisis se debe a un fallo del alopurinol por dosis baja y debe subirse de inmediato."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Exploro la articulación afectada, busco tofos y descarto puerta de entrada cutánea o úlcera en el pie.","Busco otras articulaciones inflamadas y evalúo si hay fiebre o compromiso del estado general.","Reviso pulsos, llenado capilar y sensibilidad del pie.","Busco nódulos subcutáneos indoloros en dorso de manos y rigidez de columna lumbar al amanecer."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Tiene fiebre alta, escalofríos o el pie con una herida que supure?","¿Orina menos que antes o ha notado hinchazón nueva?","¿Ha tenido cólico renal o piedras en el riñón?","¿Tiene dolor en ambos tobillos y rodillas con rigidez matutina de una hora?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Anoche me desperté con el pie hecho bolas, no aguanto ni la sábana. Ya me había pasado otras veces, pero nunca tan fuerte.»","Gota crónica de doce años con tofos en pabellones auriculares y codos, cuatro o cinco crisis al año. Enfermedad renal crónica G4 en seguimiento. Hipertensión arterial tratada con enalapril 10 mg cada 12 h y hidroclorotiazida 25 mg cada 24 h. Toma alopurinol 100 mg cada 24 h de forma irregular. No usa antiinflamatorios por indicación previa de su nefrólogo.","T 37.6 °C · TA 146/88 mmHg · FC 92 lpm · FR 18 rpm. Primera articulación metatarsofalángica derecha con eritema, calor, aumento de volumen y dolor exquisito; tofos en hélix bilateral y codos. Sin heridas, sin puerta de entrada cutánea, sin úlceras en los pies. Pulsos pedios presentes.","Ácido úrico 9.8 mg/dL (3.5–7.2) · Creatinina 2.8 mg/dL (0.6–1.1) · TFGe 22 mL/min/1.73 m² (>90) · PCR 82 mg/L (<5) · Leucocitos 12 400/µL con 80 % neutrófilos · Hemoglobina 10.2 g/dL · Plaquetas 190 000/µL · Glucosa 104 mg/dL · Líquido articular: cristales con birrefringencia negativa, sin bacterias en la tinción de Gram."]},"18":{"name":"Samuel Ríos","diagnosis":"Encefalopatía hepática grado II precipitada por estreñimiento y recaída alcohólica","blocks":[{"title":"A · Síntoma principal","options":["¿Ha bebido alcohol, ha estado estreñido, ha tenido sangrado digestivo o ha dejado alguna medicina en los últimos días?","¿Cuántos episodios previos de encefalopatía ha tenido y con qué se resolvieron?","¿Cuánta sal consume y ha aumentado de peso o el abdomen?","¿Ha tenido temblor, sudoración y ansiedad que aumentan al dejar de beber?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["El amonio de 145 con asterixis y desorientación establece encefalopatía hepática, y el líquido ascítico con 180 polimorfonucleares descarta peritonitis.","La hiponatremia de 128 contribuye al deterioro del sensorio y hay que corregirla con cuidado.","La elevación de bilirrubina e INR refleja el deterioro de la función hepática y su pronóstico.","El amonio elevado confirma por sí solo el diagnóstico y exige repetirlo cada 24 horas para guiar el tratamiento."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Valoro el grado de encefalopatía con el estado de alerta, la orientación y la asterixis, y busco signos de sangrado digestivo.","Busco focalización neurológica y signos meníngeos.","Mido perímetro abdominal, busco edema y valoro la perfusión.","Busco temblor postural fino, exoftalmos e intolerancia al calor."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Tiene fiebre o dolor abdominal, o ha sangrado por la boca o el recto?","¿Orina menos y tiene la presión baja?","¿Toma benzodiacepinas, sedantes o analgésicos con codeína?","¿Ha tenido cefalea súbita intensa o pérdida de fuerza en un lado del cuerpo?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Mi esposa dice que amanecí hablando cosas sin sentido y que estoy muy dormido. No he ido al baño en cinco días.»","Cirrosis hepática de origen alcohólico, Child-Pugh B. Varices esofágicas grado II sin sangrado previo. Ascitis manejada con espironolactona 100 mg cada 24 h y furosemida 40 mg cada 24 h. Un episodio de encefalopatía hace seis meses, resuelto. Recaída alcohólica hace dos semanas y estreñimiento de cinco días.","T 36.9 °C · TA 106/64 mmHg · FC 88 lpm · FR 18 rpm · SpO₂ 96 %. Somnoliento pero despertable, desorientado en tiempo y espacio, sin focalización ni déficit motor. Asterixis bilateral, fetor hepático, ictericia escleral, ascitis a tensión, circulación colateral. Sin rigidez de nuca ni signos meníngeos.","Amonio 145 µmol/L (15–45) · Bilirrubina total 4.2 mg/dL (0.2–1.2) · Albúmina 2.6 g/dL (3.5–5.0) · INR 1.9 (0.8–1.2) · Plaquetas 78 000/µL · Sodio 128 mEq/L (135–145) · Creatinina 1.4 mg/dL · Glucosa 88 mg/dL · Leucocitos 8 200/µL · Paracentesis: 180 polimorfonucleares/µL (<250), proteínas bajas, cultivo negativo."]},"19":{"name":"Rodolfo Madrid","diagnosis":"Hemorragia digestiva alta por úlcera gástrica con vaso visible, en paciente con antiinflamatorios","blocks":[{"title":"A · Síntoma principal","options":["¿Toma antiinflamatorios, aspirina o anticoagulantes, y ha tenido úlcera o sangrado digestivo antes?","¿Ha vomitado mucho antes del sangrado o ha tenido arcadas intensas?","¿Bebe alcohol con frecuencia o tiene diagnóstico de cirrosis?","¿Ha tenido diarrea con moco y sangre o viajes recientes?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"B · Síntomas y estudios","options":["La hemoglobina de 7.2 con urea de 78 y lactato de 3.0 indica hemorragia con repercusión hemodinámica, no anemia crónica.","La urea elevada con creatinina normal refleja la absorción de sangre en el tubo digestivo.","El INR normal y las plaquetas normales orientan a origen no variceal ni hepatopático.","La hemoglobina de 7.2 obliga a transfundir de inmediato hasta 10 g/dL antes de la endoscopia."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"C · Antecedentes y evaluación","options":["Valoro presión, frecuencia cardiaca, perfusión y ortostatismo, y busco sangre en el tacto rectal.","Palpo el abdomen buscando defensa o signos de irritación peritoneal.","Busco estigmas de hepatopatía, ascitis y circulación colateral.","Busco masas abdominales pulsátiles con soplo."],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"D · Impacto y cierre","options":["¿Sigue vomitando sangre, está somnoliento o tiene la presión cada vez más baja y la diuresis escasa?","¿Toma aspirina por la cardiopatía y debe decidirse si se suspende o se reinicia?","¿Tiene antecedente familiar de cáncer gástrico o ha bajado de peso?","¿Ha tenido fiebre y dolor en el hipocondrio derecho después de una comida grasosa?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Vomité sangre dos veces y ahora hice del baño negro. Me mareo cuando me levanto y sudo frío.»","Artrosis de rodilla en tratamiento con naproxeno 500 mg cada 12 h desde hace dos años. Cardiopatía isquémica con aspirina 81 mg cada 24 h. Hipertensión arterial con enalapril. Tabaquismo activo de 30 paquetes-año. Úlcera gástrica documentada hace cinco años, con H. pylori positivo que nunca se erradicó.","TA 92/58 mmHg · FC 118 lpm · FR 24 rpm · SpO₂ 97 % · T 36.5 °C. Pálido, sudoroso, llenado capilar de 3 segundos, extremidades frías. Abdomen blando, con dolor leve en epigastrio y sin defensa. Tacto rectal con melena. Sin estigmas de hepatopatía, sin ascitis, sin circulación colateral.","Hemoglobina 7.2 g/dL (13–17) · Hematocrito 22 % · Plaquetas 240 000/µL · Urea 78 mg/dL (15–40) · Creatinina 1.1 mg/dL · INR 1.1 · Lactato 3.0 mmol/L · Grupo sanguíneo O positivo · Endoscopia: úlcera gástrica de 1.5 cm en curvatura menor con vaso visible no sangrante, H. pylori positivo, sin várices esofágicas."]},"20":{"name":"Daniela Cruz Nolasco","diagnosis":"Cetoacidosis diabética","blocks":[{"title":"Síntomas y desencadenante","options":["¿Has tenido fiebre, vómito o dificultades para tolerar alimentos?","¿Puedes contar cuánto líquido has bebido y si has perdido peso?","¿El dolor aparece solo al comer alimentos grasos y se irradia al hombro derecho?","¿Cuándo suspendiste la insulina y desde entonces aumentaron la sed, la orina y la respiración profunda?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]},{"title":"Confirmación metabólica","options":["¿Qué muestra la creatinina sobre la función renal?","¿La radiografía de muñeca muestra una fractura desplazada?","¿Cuál es la glucosa, el pH, el bicarbonato y la concentración de cetonas sanguíneas?","¿Hay una infección u otro factor desencadenante documentado?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]},{"title":"Riesgo inmediato","options":["¿Los síntomas desaparecen completamente al ponerse lentes de lectura?","¿Cuál es el potasio sérico antes de decidir el inicio y control de la insulina?","¿Cómo están el estado de conciencia y la perfusión?","¿Hay signos de deshidratación en la exploración?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]},{"title":"Manejo prioritario","options":["¿Se necesita manejo hospitalario con líquidos, insulina monitorizada y vigilancia estrecha de electrolitos?","¿Es necesario identificar y tratar el desencadenante?","¿Se deben revisar repetidamente glucosa y potasio?","¿Basta un hipoglucemiante oral y el alta sin seguimiento?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Llevo dos días con náusea y vómito, me duele el estómago y respiro rápido y profundo; mi compañera dice que mi aliento huele raro, como a fruta, y que hoy me la pasé dormida y despistada».","Madre con diabetes tipo 2; abuela materna con hipotiroidismo. | Diabetes mellitus tipo 1 diagnosticada a los 15 años, en esquema con insulina glargina por la mañana e insulina rápida antes de cada comida. Hospitalizada a los 17 años por un cuadro parecido, con diagnóstico de cetoacidosis diabética. | Niega tabaco y alcohol. Alimentación irregular por los horarios de la cafetería; tres cafés al día. Hace tres días suspendió la insulina: una gastroenteritis le impedía retener alimentos y además se le terminó la recet","Glucosa sérica: 412 mg/dL; pH arterial: 7.14; Presión parcial de CO2 (pCO2): 27 mmHg; Bicarbonato (HCO3): 10 mEq/L; Brecha aniónica: 24 mEq/L; Cuerpos cetónicos en sangre: 4.2 mmol/L; Potasio sérico: 5.4 mEq/L; Sodio sérico: 131 mEq/L; Creatinina: 1.2 mg/dL; Hemoglobina glucosilada (HbA1c): 11.8 %; Leucocitos: 15,600/μL","Glucosa sérica: 412 mg/dL; pH arterial: 7.14; Presión parcial de CO2 (pCO2): 27 mmHg; Bicarbonato (HCO3): 10 mEq/L; Brecha aniónica: 24 mEq/L; Cuerpos cetónicos en sangre: 4.2 mmol/L; Potasio sérico: 5.4 mEq/L; Sodio sérico: 131 mEq/L; Creatinina: 1.2 mg/dL; Hemoglobina glucosilada (HbA1c): 11.8 %; Leucocitos: 15,600/μL"]},"21":{"name":"Ricardo Padilla Estrada","diagnosis":"Infarto agudo de miocardio con elevación del ST de pared inferior","blocks":[{"title":"Caracterización del dolor","options":["¿Existe antecedente de tabaquismo, diabetes o hipertensión?","¿Duele únicamente al palpar una costilla después de un golpe?","¿A qué hora comenzó el dolor opresivo persistente y se acompaña de sudoración y dificultad respiratoria?","¿El dolor se irradia a brazo, espalda o mandíbula?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]},{"title":"Confirmación cardiaca","options":["¿Un cultivo de orina identifica una bacteria urinaria?","¿Qué muestra el electrocardiograma de 12 derivaciones respecto a elevación del ST?","¿Se midió troponina y cuál fue el resultado?","¿Cómo están la frecuencia cardiaca y la presión arterial?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]},{"title":"Complicaciones","options":["¿Hay hipotensión, trastornos del ritmo, congestión o signos de choque?","¿Cuánto tiempo ha pasado desde el comienzo del dolor?","¿Hay contraindicaciones para tratamientos antitrombóticos?","¿Hay prurito localizado sin manifestaciones cardiacas?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"Decisión urgente","options":["¿Se requiere monitorización continua mientras se prepara el traslado?","¿Se revisaron contraindicaciones y antecedentes de sangrado?","¿Es adecuado dar de alta tras un analgésico sin electrocardiograma?","¿Se activó de inmediato el circuito de reperfusión coronaria y traslado a centro capacitado?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]}],"facts":["«Me despertó un dolor en el pecho como si me apretaran con una cuerda, se me va al brazo izquierdo y a la mandíbula, estoy sudando frío y no se me quita hace casi una hora».","Padre con infarto al miocardio a los 44 años; abuelo paterno con «anginas de pecho» tratadas por años. | Dislipidemia detectada hace 3 años en un chequeo laboral, sin tratamiento ni seguimiento. Sobrepeso estable. | Tabaquismo de 18 paquetes-año (una cajetilla diaria desde los 17 años). Dieta abundante en frituras y carne asada. Sedentario fuera del trabajo; cuatro cafés al día con mucho azúcar.","Troponina I ultrarreactiva: 3.6 ng/mL (control a las 3 h: 5.9); CK-MB: 52 ng/mL; Glucosa: 142 mg/dL; Colesterol LDL: 186 mg/dL; Colesterol HDL: 32 mg/dL; Triglicéridos: 310 mg/dL; Creatinina: 0.95 mg/dL; Hemoglobina: 15.2 g/dL; Electrocardiograma (estudio complementario): Elevación del segmento ST de 3 mm en II, III y aVF","Troponina I ultrarreactiva: 3.6 ng/mL (control a las 3 h: 5.9); CK-MB: 52 ng/mL; Glucosa: 142 mg/dL; Colesterol LDL: 186 mg/dL; Colesterol HDL: 32 mg/dL; Triglicéridos: 310 mg/dL; Creatinina: 0.95 mg/dL; Hemoglobina: 15.2 g/dL; Electrocardiograma (estudio complementario): Elevación del segmento ST de 3 mm en II, III y aVF"]},"22":{"name":"Fernanda Ríos Salazar","diagnosis":"Embolia pulmonar de rama lobar derecha","blocks":[{"title":"Factores de riesgo","options":["¿Ha tenido urticaria tras cambiar de detergente?","¿Hubo inmovilidad prolongada en el viaje y uso de anticonceptivos con estrógeno?","¿Hay historia familiar de trombosis?","¿El dolor aumenta al inspirar profundamente?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]},{"title":"Evaluación respiratoria","options":["¿Cómo están la saturación de oxígeno, frecuencia respiratoria y signos de inestabilidad?","¿Existe disnea de inicio brusco sin fiebre?","¿La pierna tiene edema o dolor compatible con trombosis?","¿La cefalea mejora al estar en una habitación oscura?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"Estudios específicos","options":["¿Cuál es el dímero D documentado?","¿Qué muestran gasometría y troponina?","¿El ultrasonido tiroideo confirma hipertiroidismo autoinmune?","¿Qué muestra la angio-TC sobre defectos de llenado en arterias pulmonares?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]},{"title":"Conducta inicial","options":["¿Se requiere monitorización por hipoxemia?","¿Un antitusivo aislado corrige un trombo pulmonar?","¿Se debe estratificar el riesgo y valorar anticoagulación y soporte hospitalario?","¿Existen contraindicaciones o riesgo de sangrado?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]}],"facts":["«Desde anoche me duele el lado derecho del pecho cuando respiro hondo, me falta el aire y el corazón va acelerado; vengo de llegar en autobús de Guadalajara, diez horas seguidas sin bajar».","Madre con trombosis venosa profunda en la pierna a los 40 años, hospitalizada y anticoagulada. | Niega enfermedades crónicas. Toma anticonceptivos orales combinados (con estrógenos) desde hace 3 años, sin revisiones recientes. | Viaje en autobús de 10 horas la víspera. No fuma; alcohol social. Peso normal. Sin cirugías, embarazos ni inmovilizaciones previas.","D-dímero: 2,850 ng/mL; Gasometría: pH: 7.49; Gasometría: pO2: 61 mmHg; Gasometría: pCO2: 29 mmHg; Oxigenación (aire ambiente): 89 %; Troponina I: 0.12 ng/mL; Leucocitos: 9,200/μL; Angio-TC de tórax (estudio complementario): Defecto de llenado en la rama lobar inferior de la arteria pulmonar derecha","D-dímero: 2,850 ng/mL; Gasometría: pH: 7.49; Gasometría: pO2: 61 mmHg; Gasometría: pCO2: 29 mmHg; Oxigenación (aire ambiente): 89 %; Troponina I: 0.12 ng/mL; Leucocitos: 9,200/μL; Angio-TC de tórax (estudio complementario): Defecto de llenado en la rama lobar inferior de la arteria pulmonar derecha"]},"23":{"name":"Eduardo Nieves Portillo","diagnosis":"Meningitis bacteriana meningocócica","blocks":[{"title":"Signos de alarma","options":["¿Coinciden fiebre alta, rigidez de nuca, fotofobia y lesiones petequiales?","¿Hay alteración del estado mental o convulsiones?","¿Cuánto tiempo llevan los síntomas?","¿La molestia se limita a una contractura tras ejercicio?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"Contacto y riesgo","options":["¿Hay compañeros con fiebre o síntomas recientes?","¿Se ha identificado un brote en el entorno?","¿El dolor empezó al masticar alimentos duros?","¿Convive estrechamente con otras personas en casa compartida y tiene vacunación meningocócica documentada?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]},{"title":"Datos de laboratorio","options":["¿Hay marcadores de inflamación sistémica?","¿Un perfil de lípidos demuestra la causa de la rigidez de nuca?","¿Qué indican el LCR con neutrófilos, glucosa baja y diplococos gramnegativos?","¿Qué muestran la proteína y presión de apertura del LCR?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]},{"title":"Intervención urgente","options":["¿Conviene esperar varios días al cultivo sin iniciar tratamiento?","¿Es necesario iniciar tratamiento antibiótico IV urgente y aplicar precauciones de aislamiento?","¿Deben valorarse soporte hospitalario y complicaciones?","¿Es preciso identificar contactos cercanos para prevención?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]}],"facts":["«Desde esta mañana tengo 39 grados, me duele la cabeza como nunca en la vida, la nuca no me deja bajar la barbilla y la luz me molesta; en el torso me salieron manchitas moradas pequeñas».","Sin antecedentes relevantes; padres sanos. | Niega padecimientos crónicos, cirugías y traumatismos. No cuenta con vacunación contra meningococo documentada; cartilla incompleta. | Convivencia estrecha con cinco estudiantes en una casa pequeña; comparten botellas, utensilios y ventiladores. No fuma; asiste los fines de semana a fiestas con poca ventilación.","LCR: presión de apertura: 27 cm H2O; LCR: leucocitos: 3,100/μL (92 % neutrófilos); LCR: glucosa (glucorraquia): 26 mg/dL; LCR: proteínas (proteinorraquia): 220 mg/dL; LCR: tinción de Gram: Diplococos Gram negativos intracelulares; Glucosa sérica: 104 mg/dL; Leucocitos en sangre: 21,000/μL; Proteína C reactiva: 210 mg/L; Lactato sérico: 3.4 mmol/L","LCR: presión de apertura: 27 cm H2O; LCR: leucocitos: 3,100/μL (92 % neutrófilos); LCR: glucosa (glucorraquia): 26 mg/dL; LCR: proteínas (proteinorraquia): 220 mg/dL; LCR: tinción de Gram: Diplococos Gram negativos intracelulares; Glucosa sérica: 104 mg/dL; Leucocitos en sangre: 21,000/μL; Proteína C reactiva: 210 mg/L; Lactato sérico: 3.4 mmol/L"]},"24":{"name":"Alejandra Ocampo Vidal","diagnosis":"Pancreatitis aguda alcohólica","blocks":[{"title":"Patrón del dolor","options":["¿Hay náuseas y vómitos continuos?","¿Mejora o empeora al cambiar de postura?","¿El dolor se limita a la pantorrilla tras caminar?","¿Comenzó el dolor epigástrico irradiado a la espalda después de consumir mucho alcohol?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]},{"title":"Confirmación bioquímica","options":["¿Se midieron glucosa, calcio y función renal?","¿Una TSH elevada explica directamente la pancreatitis aguda?","¿La lipasa está elevada y se relaciona con los síntomas?","¿Cuál es la amilasa documentada?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]},{"title":"Etiología y complicaciones","options":["¿Existe dolor aislado en la articulación del primer dedo del pie?","¿El ultrasonido informa inflamación pancreática y ausencia de litiasis vesicular?","¿Cuánta ingesta de alcohol precedió al cuadro?","¿Hay datos de hipovolemia y respuesta a líquidos?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]},{"title":"Plan de atención","options":["¿Se necesita analgesia, hidratación guiada por respuesta y vigilancia de gravedad?","¿Se debe reevaluar volumen, función renal y dolor?","¿Conviene investigar desencadenantes y complicaciones?","¿Se indican antibióticos preventivos a todos los casos sin infección?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Anoche celebramos el cumpleaños de un amigo, tomé bastante, y desde la madrugada me duele el estómago arriba, un dolor que atraviesa hacia la espalda como un cinturón; he vomitado cuatro veces y no se me quita».","Madre con cálculos en la vesícula operada hace 5 años; padre con hipertensión arterial. | Niega padecimientos crónicos, cirugías previas y medicamentos de uso regular. | Ingesta de alcohol en episodios de atracón los fines de semana (6 a 8 copas) desde los 20 años. No fuma. Alimentación irregular con mucha fritura en el trabajo.","Lipasa: 915 U/L; Amilasa: 680 U/L; Leucocitos: 16,800/μL; Glucosa: 152 mg/dL; AST: 118 U/L; ALT: 86 U/L; Proteína C reactiva: 148 mg/L; Calcio total: 8.0 mg/dL; Creatinina: 1.1 mg/dL; Ultrasonido abdominal (estudio complementario): Páncreas aumentado de volumen con halo peripancreático; vesícula sin litiasis","Lipasa: 915 U/L; Amilasa: 680 U/L; Leucocitos: 16,800/μL; Glucosa: 152 mg/dL; AST: 118 U/L; ALT: 86 U/L; Proteína C reactiva: 148 mg/L; Calcio total: 8.0 mg/dL; Creatinina: 1.1 mg/dL; Ultrasonido abdominal (estudio complementario): Páncreas aumentado de volumen con halo peripancreático; vesícula sin litiasis"]},"25":{"name":"Katia Arana Ibarra","diagnosis":"Pielonefritis aguda derecha (infección urinaria alta no complicada)","blocks":[{"title":"Cuadro urinario","options":["¿Hay episodios de infecciones urinarias previas?","¿El dolor comienza en el pecho durante el esfuerzo?","¿Se asocian disuria, polaquiuria, fiebre y dolor en el costado derecho?","¿Desde cuándo comenzaron los síntomas?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]},{"title":"Exploración dirigida","options":["¿Hay fotofobia asociada a una cefalea unilateral con aura?","¿El puñopercusión lumbar derecha es dolorosa y hay fiebre?","¿Cómo están la frecuencia cardiaca y la presión?","¿Se toleran líquidos y medicamentos por vía oral?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]},{"title":"Confirmación microbiológica","options":["¿El EGO muestra piuria, nitritos y el urocultivo identifica sensibilidad del microorganismo?","¿Qué microorganismo creció en el urocultivo?","¿Hay alteraciones de creatinina o leucocitos?","¿La serología de hepatitis confirma infección urinaria?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"Tratamiento razonado","options":["¿Hace falta comprobar respuesta clínica y tolerancia oral?","¿Hay criterios de referencia hospitalaria?","¿Basta analgesia sin tratar la infección renal febril?","¿Se necesita antibiótico según cultivo, alergias, resistencia local y gravedad?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]}],"facts":["«Llevo tres días con ardor al orinar y ganas de ir todo el tiempo; desde ayer tengo 38 y medio de fiebre, me duele la espalda de un lado como si me golpearan y hoy me dio náusea».","Madre con diabetes tipo 2 en tratamiento; padre sano. | Cistitis hace 8 meses: se automedicó con un antibiótico de sobres que tomó «tres días y abandonó». Niega litiasis, embarazos y cirugías. | Hidratación escasa (menos de un litro de agua al día). Retiene la orina durante clases y turnos hospitalarios. No usa anticonceptivos hormonales.","EGO: esterasa leucocitaria: +++ (positiva); EGO: nitritos: Positivos; EGO: piuria: > 50 leucocitos/μL; Urocultivo: Escherichia coli > 100,000 UFC/mL; sensible a ciprofloxacino y ceftriaxona; Leucocitos en sangre: 15,900/μL (87 % neutrófilos); Proteína C reactiva: 102 mg/L; Creatinina: 0.9 mg/dL; Glucosa: 98 mg/dL","EGO: esterasa leucocitaria: +++ (positiva); EGO: nitritos: Positivos; EGO: piuria: > 50 leucocitos/μL; Urocultivo: Escherichia coli > 100,000 UFC/mL; sensible a ciprofloxacino y ceftriaxona; Leucocitos en sangre: 15,900/μL (87 % neutrófilos); Proteína C reactiva: 102 mg/L; Creatinina: 0.9 mg/dL; Glucosa: 98 mg/dL"]},"26":{"name":"Bruno Delgadillo Ruiz","diagnosis":"Anemia megaloblástica por deficiencia de vitamina B12","blocks":[{"title":"Anemia y neurología","options":["¿Tiene un dolor torácico que desaparece al agacharse?","¿El cansancio se acompaña de glositis, parestesias e inestabilidad al caminar?","¿Cuándo comenzaron los síntomas?","¿Qué cambios ha notado en la sensibilidad de manos y pies?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]},{"title":"Antecedentes nutricionales","options":["¿Mantiene dieta vegana estricta sin suplementos de vitamina B12?","¿Hay antecedentes familiares de anemia?","¿Hay síntomas gastrointestinales o factores de mala absorción?","¿El dolor aparece únicamente tras comidas grasas?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"Estudios de confirmación","options":["¿Cómo están hemoglobina y reticulocitos?","¿Se midió ácido fólico para el diagnóstico diferencial?","¿La radiografía torácica identifica la causa directa de la macrocitosis?","¿Coinciden B12 baja, VCM elevado y frotis con neutrófilos hipersegmentados?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]},{"title":"Manejo y seguimiento","options":["¿Se deben revisar dieta y adherencia?","¿El hierro aislado revierte la neuropatía por déficit de B12?","¿Debe reponerse la vitamina B12 y evaluarse la afectación neurológica y la causa de la carencia?","¿Es necesario vigilar mejoría hematológica?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]}],"facts":["«Me siento agotado desde hace meses, se me duermen las manos y los pies con hormigueo, me cuesta caminar derecho, se me puso la lengua roja y lisa y todos me dicen que estoy pálido».","Abuela materna con anemia «que se trataba con inyecciones» durante años; padres sanos. | Niega padecimientos diagnosticados, cirugías y medicación regular; no toma vitaminas ni suplementos. | Veganismo estricto desde hace 3 años, sin suplementación de B12 y con escasa ingesta de alimentos fortificados. No fuma; consume de 2 a 3 bebidas energéticas al día.","Hemoglobina: 8.7 g/dL; Volumen corpuscular medio (VCM): 114 fL; Leucocitos: 3,100/μL; Plaquetas: 132,000/μL; Reticulocitos: 0.3 %; Vitamina B12: 74 pg/mL; Ácido fólico: 11 ng/mL; Lactato deshidrogenasa (LDH): 685 U/L; Bilirrubina indirecta: 1.9 mg/dL; Frotis de sangre periférica (estudio complementario): Macrocitosis, ovalocitos y neutrófilos hipersegmentados (más de 5 lóbulos)","Hemoglobina: 8.7 g/dL; Volumen corpuscular medio (VCM): 114 fL; Leucocitos: 3,100/μL; Plaquetas: 132,000/μL; Reticulocitos: 0.3 %; Vitamina B12: 74 pg/mL; Ácido fólico: 11 ng/mL; Lactato deshidrogenasa (LDH): 685 U/L; Bilirrubina indirecta: 1.9 mg/dL; Frotis de sangre periférica (estudio complementario): Macrocitosis, ovalocitos y neutrófilos hipersegmentados (más de 5 lóbulos)"]},"27":{"name":"Monserrat Zepeda Lugo","diagnosis":"Enfermedad de Graves (hipertiroidismo autoinmune)","blocks":[{"title":"Síntomas tiroideos","options":["¿Hay pérdida de peso pese a apetito, temblor, palpitaciones e intolerancia al calor?","¿Hay dificultad para dormir o nerviosismo?","¿Aparecieron cambios oculares recientes?","¿El principal síntoma es estreñimiento con intolerancia marcada al frío?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"Exploración física","options":["¿Cómo están el pulso y el temblor fino?","¿Se percibe piel cálida y húmeda?","¿El dolor se localiza exclusivamente en una articulación inflamada?","¿Se observa bocio difuso con signos oculares compatibles con hipertiroidismo?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]},{"title":"Pruebas hormonales","options":["¿El electrocardiograma registra taquicardia?","¿Una glucosa normal descarta la enfermedad tiroidea?","¿Se encuentra TSH suprimida, hormonas tiroideas elevadas y TRAb positivo?","¿Qué muestra el ultrasonido tiroideo?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]},{"title":"Tratamiento y seguridad","options":["¿Se debe dar levotiroxina para el hipertiroidismo activo?","¿Se debe valorar antitiroideo y control sintomático con revisión de contraindicaciones?","¿Se evaluaron posibles riesgos de los medicamentos?","¿Se contempla seguimiento de hormonas tiroideas y efectos adversos?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]}],"facts":["«He bajado 9 kilos en tres meses comiendo de todo y hasta más de lo normal, el corazón me late muy rápido todo el día, sudo sin motivo, tiemblo y últimamente todo me irrita; mi mamá dice que se me están saliendo los ojos».","Madre con hipotiroidismo por tiroiditis de Hashimoto en tratamiento; tía materna con «tiroides activa» operada hace años. | Niega padecimientos diagnosticados; no toma medicación de forma regular. | Cuatro o cinco cafés al día; sueño irregular por la maestría; no fuma; niega consumo de suplementos o productos «quemadores».","TSH: 0.008 μUI/mL; T4 libre: 3.1 ng/dL; T3 total: 340 ng/dL; TRAb (anticuerpos contra el receptor de TSH): 7.2 IU/L; Anti-TPO: 88 UI/mL; Glucosa: 96 mg/dL; Colesterol total: 118 mg/dL; Electrocardiograma (estudio complementario): Taquicardia sinusal a 116 lpm; Ultrasonido tiroideo (estudio complementario): Tiroides aumentada de tamaño con hipervascularización difusa («infierno tiroideo»)","TSH: 0.008 μUI/mL; T4 libre: 3.1 ng/dL; T3 total: 340 ng/dL; TRAb (anticuerpos contra el receptor de TSH): 7.2 IU/L; Anti-TPO: 88 UI/mL; Glucosa: 96 mg/dL; Colesterol total: 118 mg/dL; Electrocardiograma (estudio complementario): Taquicardia sinusal a 116 lpm; Ultrasonido tiroideo (estudio complementario): Tiroides aumentada de tamaño con hipervascularización difusa («infierno tiroideo»)"]},"28":{"name":"Ismael Cárdenas Torres","diagnosis":"Tuberculosis pulmonar","blocks":[{"title":"Síntomas infecciosos","options":["¿Cuánto peso ha perdido?","¿Se acompaña de fiebre prolongada?","¿Hay tos de un día tras exposición breve a polvo sin otros síntomas?","¿La tos de semanas, la hemoptisis, sudoración nocturna y pérdida de peso son persistentes?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]},{"title":"Epidemiología y contacto","options":["¿Existen condiciones de inmunosupresión?","¿La familia tiene antecedentes de migraña con aura?","¿Convive en un espacio poco ventilado con alguien previamente tratado por tuberculosis?","¿Qué duración tuvo el contacto estrecho?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]},{"title":"Confirmación etiológica","options":["¿Una prueba de glucosa normal descarta tuberculosis?","¿La baciloscopia y GeneXpert identifican tuberculosis y susceptibilidad a rifampicina?","¿La radiografía muestra cavitación apical?","¿Se realizó evaluación de VIH?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]},{"title":"Manejo y prevención","options":["¿Se requiere esquema combinado supervisado, medidas de prevención respiratoria y seguimiento?","¿Debe notificarse conforme a normativa sanitaria aplicable?","¿Hay que evaluar contactos y adherencia?","¿Es suficiente un antibiótico aislado por pocos días?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]}],"facts":["«Llevo más de un mes y medio con tos que no se me quita y con flema; la semana pasada escupí con un poco de sangre, de noche sudo tanto que me cambio la camiseta y he bajado como 7 kilos sin querer».","Sin antecedentes relevantes; padres sanos. | El tío con quien comparte cuarto fue diagnosticado con tuberculosis pulmonar hace un año y completó su tratamiento. Niega otras enfermedades; sin estudios previos de VIH. | Vivienda pequeña con poca ventilación; duerme con el tío en el mismo cuarto. No fuma; alcohol social. No ha viajado fuera del estado.","Baciloscopia de esputo (tinción Ziehl-Neelsen): BAAR ++ (positiva); GeneXpert MTB/RIF (estudio complementario): Mycobacterium tuberculosis detectado; sin resistencia a rifampicina; Leucocitos: 8,900/μL; Proteína C reactiva: 64 mg/L; Velocidad de sedimentación globular (VSG): 78 mm/h; Prueba de VIH (estudio complementario): No reactiva; Glucosa: 92 mg/dL; Radiografía de tórax (estudio complementario): Infiltrado con cavitación en el lóbulo superior derecho","Baciloscopia de esputo (tinción Ziehl-Neelsen): BAAR ++ (positiva); GeneXpert MTB/RIF (estudio complementario): Mycobacterium tuberculosis detectado; sin resistencia a rifampicina; Leucocitos: 8,900/μL; Proteína C reactiva: 64 mg/L; Velocidad de sedimentación globular (VSG): 78 mm/h; Prueba de VIH (estudio complementario): No reactiva; Glucosa: 92 mg/dL; Radiografía de tórax (estudio complementario): Infiltrado con cavitación en el lóbulo superior derecho"]},"29":{"name":"Adrián Beltrán Iribe","diagnosis":"Hepatotoxicidad por paracetamol (sobredosis escalonada)","blocks":[{"title":"Exposición a medicamentos","options":["¿Ha tomado antigripales que también contienen paracetamol?","¿El dolor inició exclusivamente al correr sin consumir analgésicos?","¿Cuánto paracetamol ha tomado cada día y cuántos productos lo contienen?","¿Cuándo fue la última dosis y cuánto tiempo lleva con tomas repetidas?"],"grades":["Buena","Otro diagnóstico","Correcta","Buena"]},{"title":"Síntomas y daño hepático","options":["¿La exploración muestra una luxación de hombro como causa principal?","¿Se presentan náuseas, dolor en hipocondrio derecho e ictericia tras la exposición?","¿Hay confusión o somnolencia?","¿Se conoce consumo concomitante de alcohol u otros fármacos?"],"grades":["Otro diagnóstico","Correcta","Buena","Buena"]},{"title":"Evaluación toxicológica","options":["¿Qué muestran AST, ALT, INR y concentración de paracetamol tras las tomas repetidas?","¿Cómo está la función renal?","¿Se dispone de datos de tiempo y cantidad de exposición?","¿Una creatinina normal excluye por sí sola hepatotoxicidad?"],"grades":["Correcta","Buena","Buena","Otro diagnóstico"]},{"title":"Antídoto urgente","options":["¿Se requieren controles seriados de coagulación y función hepática?","¿Es importante suspender productos que contengan paracetamol?","¿Se debe seguir tomando paracetamol para tratar la propia intoxicación?","¿Debe iniciarse evaluación toxicológica urgente y considerar N-acetilcisteína según protocolo?"],"grades":["Buena","Buena","Otro diagnóstico","Correcta"]}],"facts":["«Me sacaron una muela hace tres días y me duele muchísimo; he tomado paracetamol de mil miligramos cada tres o cuatro horas, día y noche, y también un antigripal que me recomendaron en la farmacia. Hoy me siento mal, con náusea, y me duele aquí abajo de las costillas del lado derecho».","Madre con gastritis crónica; padre sano. | Niega padecimientos diagnosticados, consumo de alcohol y medicación crónica; niega alergias. | Automedicación habitual con analgésicos de mostrador. No fuma; bebe refresco a diario. La automedicación le parece «normal, si es de farmacia».","AST: 420 U/L; ALT: 465 U/L; Bilirrubina total: 2.4 mg/dL; INR (tiempo de protrombina internacional): 1.7; Creatinina: 1.3 mg/dL; Glucosa: 88 mg/dL; Fosfatasa alcalina: 118 U/L; Paracetamol sérico (estudio complementario): 64 μg/mL a más de 24 horas de la última toma; Serologías de hepatitis A, B y C (estudio complementario): Negativas","AST: 420 U/L; ALT: 465 U/L; Bilirrubina total: 2.4 mg/dL; INR (tiempo de protrombina internacional): 1.7; Creatinina: 1.3 mg/dL; Glucosa: 88 mg/dL; Fosfatasa alcalina: 118 U/L; Paracetamol sérico (estudio complementario): 64 μg/mL a más de 24 horas de la última toma; Serologías de hepatitis A, B y C (estudio complementario): Negativas"]}};
const entry=BANK[String(caseId)];
if(difficulty===1||!entry||st.done||st.answered||st.view!=='diagnosis'||!st.panel||st._hhQuizDoneCase===caseId){cleanQuiz();return;}
const canvas=document.querySelector('canvas');if(!canvas)return;
let shade=document.getElementById(shadeId);
if(!shade){
 shade=document.createElement('div');shade.id=shadeId;
 shade.style.cssText='position:fixed;inset:0;z-index:2147483499;background:rgba(7,17,28,.57);pointer-events:none;';
 document.body.appendChild(shade);
}
showConsultButtons(true);
const saved=runtimeScene._hhQuizProgress;
let box=old;
if(!box){
 box=document.createElement('div');box.id='hh-interrogatorio-caso-v1';
 box.style.cssText='position:fixed;z-index:2147483500;box-sizing:border-box;background:linear-gradient(115deg,#ead3a0,#f7e8bf 42%,#e2c18c);border:7px ridge #8c5c2c;border-radius:10px;box-shadow:0 12px 38px #000b;color:#42290f;font-family:Georgia,serif;overflow:hidden;display:flex;flex-direction:column;padding:15px 20px;';
 box.innerHTML='<div style="display:flex;justify-content:flex-end"><button type="button" data-close style="min-height:44px;background:#674527;color:#fff1d2;padding:6px 12px;border:2px solid #3d2818;border-radius:5px;font-weight:bold;cursor:pointer">Cerrar</button></div><div data-title style="text-align:center;font-weight:bold;font-size:19px;line-height:1.35"></div><div data-question style="font-weight:bold;font-size:15px;margin:12px 0 8px"></div><div data-options style="overflow:auto;flex:0 1 auto;min-height:0;max-height:48vh"></div><div data-feedback style="display:none;font-size:13px;line-height:1.4;max-height:132px;overflow:auto;padding:7px 0"></div><button data-next style="background:#674527;color:#fff1d2;padding:9px;border:2px solid #3d2818;border-radius:6px;font-weight:bold;cursor:pointer;display:none">Siguiente bloque</button>';
 document.body.appendChild(box);
 box._caseId=caseId;
 const progress=saved?.caseId===caseId&&saved.order===st.order?saved:{caseId,order:st.order,block:0,score:0,choice:null,feedback:''};
 runtimeScene._hhQuizProgress=progress;
 box._block=progress.block;box._answered=progress.choice!==null;box._score=progress.score;
 box.querySelector('[data-close]').onclick=()=>{
  st.panel=false;
  cleanQuiz();
 };
 const showFeedback=options=>{
  const feedback=box.querySelector('[data-feedback]');
  feedback.textContent=progress.feedback;
  feedback.style.display='block';
  [...options.querySelectorAll('button')].forEach((button,i)=>{
   button.disabled=true;
   if(i===progress.choice)button.style.background='#d8c28c';
  });
  const next=box.querySelector('[data-next]');
  next.style.display='block';
  next.textContent=box._block===3?'Terminar interrogatorio y diagnosticar':'Continuar al siguiente bloque';
 };
 const render=()=>{
  const b=entry.blocks[box._block];box.querySelector('[data-title]').textContent=(difficulty===2?'MEDIO':'DIFÍCIL')+' · CASO '+(caseId%10+1)+' · '+entry.name+' · BLOQUE '+(box._block+1)+'/4';
  box.querySelector('[data-question]').textContent=b.title+' — Selecciona la pregunta o acción clínica más adecuada';
  const options=box.querySelector('[data-options]');options.innerHTML='';
  b.options.forEach((q,i)=>{
   const btn=document.createElement('button');btn.textContent='ABCD'[i]+') '+q;
   btn.style.cssText='display:block;text-align:left;width:100%;margin:6px 0;padding:9px 11px;border:1px solid #a17a46;border-radius:5px;background:#fff3d4;color:#392510;font:14px/1.35 Georgia,serif;cursor:pointer;white-space:normal;';
   btn.onclick=()=>{
    if(box._answered)return;box._answered=true;
    const grade=b.grades[i];
    if(grade==='Correcta')box._score++;
    // Respuesta contextual: nunca inventar resultados clinicos no documentados.
    const history=st._hhPatientHistory||(st._hhPatientHistory={});
    const notes=history[caseId]||(history[caseId]=[]);
    const category=['Motivo de consulta','Sintomas y estudios','Antecedentes y evaluacion','Impacto y cierre'][box._block];
    const documented=String((entry.facts||[])[box._block]||'').trim();
     const reply=documented?'Dato disponible en el expediente: '+documented.slice(0,300)+(documented.length>300?'…':''):'No hay datos adicionales documentados para responder esta pregunta; consulta el expediente.';
    const gradeText=grade==='Correcta'?'Pregunta idonea para orientar el caso.':grade==='Buena'?'Pregunta util, aunque menos orientadora.':grade==='Otro diagnóstico'?'Esta pregunta orienta hacia otra posibilidad.':'Pregunta registrada; aun no hay una valoracion validada.';
    notes.push({section:category,question:q,response:reply,grade:grade});
    progress.feedback=reply+'  ·  '+gradeText+'  ·  Dato anotado en el expediente.';
    progress.choice=i;progress.score=box._score;
    showFeedback(options);
   };options.appendChild(btn);
  });
  box.querySelector('[data-feedback]').textContent='';box.querySelector('[data-feedback]').style.display='none';box.querySelector('[data-next]').style.display='none';
  if(box._answered)showFeedback(options);
 };
 box.querySelector('[data-next]').onclick=()=>{
  if(!box._answered)return;
  if(box._block===3){st._hhQuizDoneCase=caseId;st._hhQuizResults=st._hhQuizResults||{};st._hhQuizResults[caseId]={answered:4,idoneas:box._score};box.remove();shade.remove();showConsultButtons(false);return;}
  box._block++;box._answered=false;progress.block=box._block;progress.choice=null;progress.feedback='';render();
 };
 render();
}
if(box._caseId!==caseId){box.remove();shade.remove();showConsultButtons(false);return;}
const r=canvas.getBoundingClientRect();
box.style.left=(r.left+r.width*.20)+'px';box.style.top=(r.top+r.height*.16)+'px';box.style.width=(r.width*.62)+'px';box.style.height='auto';box.style.maxHeight=(r.height*.73)+'px';
})();

// Etapa 4: las pruebas están unificadas en Herramientas médicas (evento 16).
if(typeof document!=='undefined'){const old=document.getElementById('hh-tests-med-v1');if(old)old.remove();}

};
gdjs.w_95pantalla_95juegoCode.userFunc0xaff8d0 = function GDJSInlineCode(runtimeScene) {
// MedQuest · Receta interactiva robusta, 30 casos, misma escena (sin dependencias).
(function(){
 if(typeof document==='undefined')return;
 const game=runtimeScene.getGame(), st=game._clinic, ID='hh-recetario-clinico-v1';
 let root=document.getElementById(ID);
 if(!st||st.scene!==runtimeScene||st.done){if(root)root.remove();return;}
 const data=[{"id":1,"diagnosis":"Apendicitis aguda","symptoms":"«Anoche me empezó aquí, en el ombligo. Ya no puedo ni caminar derecho y mi mamá dice que estoy caliente. No he querido comer.»","choices":["Laxantes y observación en casa","Valoración quirúrgica urgente; ayuno, líquidos IV y analgesia bajo supervisión","Antibiótico oral y alta sin valoración quirúrgica"],"correct":1,"urgent":true,"medication":"Analgesia y antibióticos perioperatorios","clinicalNote":"No se resuelve con receta domiciliaria; requiere valoración quirúrgica urgente.","rxOptions":[{"name":"Analgesia indicada por equipo hospitalario","valid":true,"required":true},{"name":"Antibiótico perioperatorio cuando esté indicado","valid":true,"required":false},{"name":"Laxante y alta a domicilio","valid":false,"required":false}]},{"id":2,"diagnosis":"Diabetes mellitus tipo 2","symptoms":"«Tres meses con mucha sed y orino a cada rato, sobre todo en la noche. Bajé de peso sin hacer dieta y traigo comezón aquí en la ingle. A veces veo borroso.»","choices":["Suspender toda evaluación y dar de alta","Antibiótico para controlar la glucosa","Confirmar hiperglucemia y evaluar función renal antes de elegir tratamiento antidiabético"],"correct":2,"urgent":false,"medication":"Metformina, si está indicada","clinicalNote":"Confirmar diabetes y evaluar función renal, contraindicaciones y posibles síntomas de descompensación.","rxOptions":[{"name":"Metformina cuando el perfil clínico y renal la permita","valid":true,"required":true},{"name":"Otro fármaco antidiabético según evaluación y comorbilidades","valid":true,"required":false},{"name":"Antibiótico para disminuir glucosa","valid":false,"required":false}]},{"id":3,"diagnosis":"Neumonía adquirida en la comunidad","symptoms":"«Cuatro días con tos y fiebre. Anoche sentí que me falta el aire. Me duele aquí, del lado derecho, cuando respiro hondo.»","choices":["Evaluar gravedad, oxigenación y necesidad de antibiótico para neumonía","Anticoagulante sin evidencia de trombosis","Antitusivo como único manejo pese a dificultad respiratoria"],"correct":0,"urgent":true,"medication":"Antibiótico apropiado para neumonía bacteriana","clinicalNote":"Elegir según gravedad, comorbilidades, alergias y recomendaciones locales; no todas las neumonías son iguales.","rxOptions":[{"name":"Antibiótico indicado si la neumonía es bacteriana","valid":true,"required":true},{"name":"Oxígeno suplementario si hay hipoxemia","valid":true,"required":false},{"name":"Antitusivo como único tratamiento de una neumonía grave","valid":false,"required":false}]},{"id":4,"diagnosis":"Pielonefritis aguda","symptoms":"«Desde anteayer me arde al orinar y veo la orina rosada. Anoche me subió la fiebre y me duele la espalda baja, de este lado.»","choices":["Solo analgésico sin tratar infección febril","Diurético como tratamiento de infección renal","Urocultivo y antibiótico dirigido según gravedad, alergias y función renal"],"correct":2,"urgent":true,"medication":"Antibiótico sistémico para infección urinaria alta","clinicalNote":"Tomar urocultivo y ajustar según susceptibilidad, embarazo, función renal y gravedad.","rxOptions":[{"name":"Antibiótico sistémico ajustado a cultivos y valoración","valid":true,"required":true},{"name":"Analgésico apropiado según función renal","valid":true,"required":false},{"name":"Diurético como único tratamiento de infección renal","valid":false,"required":false}]},{"id":5,"diagnosis":"Migraña con aura","symptoms":"«Desde hace años me dan estos dolores. Hoy primero vi una lucecita que me tapaba la mitad de la vista y a los 20 minutos empezó el dolor de un solo lado. La luz y el ruido me matan y vomité en el baño.»","choices":["Opioides de uso habitual como primera opción","Antibiótico sin evidencia de infección","Tratamiento agudo de migraña y evaluación de signos de alarma"],"correct":2,"urgent":false,"medication":"Antiinflamatorio o triptán, cuando sea apropiado","clinicalNote":"Descartar signos neurológicos de alarma y contraindicaciones cardiovasculares.","rxOptions":[{"name":"Antiinflamatorio o triptán apropiado, no ambos de rutina","valid":true,"required":true},{"name":"Antiemético si está indicado por las náuseas","valid":true,"required":false},{"name":"Opioide como primera opción habitual","valid":false,"required":false}]},{"id":6,"diagnosis":"Crisis asmática","symptoms":"«Desde hace tres noches me despierto con el pecho silbando y tos seca. Hoy no pude subir las escaleras de la escuela. Me pasa más cuando hay polvo o cuando corremos en educación física.»","choices":["Antibiótico como único tratamiento del broncoespasmo","Sedante respiratorio en crisis","Broncodilatador inhalado de rescate y valorar oxígeno y corticoide según gravedad"],"correct":2,"urgent":true,"medication":"Salbutamol inhalado; corticoide sistémico si está indicado","clinicalNote":"La dificultad respiratoria intensa exige atención urgente y reevaluación de respuesta.","rxOptions":[{"name":"Salbutamol inhalado de rescate según valoración","valid":true,"required":true},{"name":"Corticoide sistémico en crisis moderada-grave si está indicado","valid":true,"required":false},{"name":"Sedante respiratorio como primera medida","valid":false,"required":false}]},{"id":7,"diagnosis":"Colecistitis aguda","symptoms":"«Anoche cené tacos de carnitas y a las tres horas me empezó este dolor aquí, arriba del estómago, del lado derecho. Se me va hacia el omóplato. Vomité dos veces y amanecí caliente.»","choices":["Laxante estimulante y alta","Valoración hospitalaria y quirúrgica; analgesia y antibiótico según evaluación","Solo antiácido y alta"],"correct":1,"urgent":true,"medication":"Analgesia y antibiótico hospitalario cuando esté indicado","clinicalNote":"Evaluación quirúrgica; no sustituir por antiácidos o laxantes.","rxOptions":[{"name":"Analgésico hospitalario según valoración","valid":true,"required":true},{"name":"Antibiótico hospitalario cuando esté indicado","valid":true,"required":false},{"name":"Antiácido como único tratamiento y alta","valid":false,"required":false}]},{"id":8,"diagnosis":"Síndrome coronario agudo con elevación del ST","symptoms":"«Hace una hora, cuando estaba sentado viendo la tele, me empezó esto: siento una piedra aquí en el pecho. Me suda la frente y me duele el brazo izquierdo. No se me ha quitado.»","choices":["Receta de antiácido y alta","Activar protocolo de infarto y reperfusión urgente en hospital","Esperar en casa a que desaparezca el dolor"],"correct":1,"urgent":true,"medication":"Antiagregantes y anticoagulación según protocolo hospitalario","clinicalNote":"La prioridad es reperfusión urgente; valorar contraindicaciones y monitorizar.","rxOptions":[{"name":"Antiagregante bajo protocolo de síndrome coronario agudo","valid":true,"required":true},{"name":"Anticoagulación hospitalaria cuando esté indicada","valid":true,"required":false},{"name":"Antiácido como sustituto de la reperfusión","valid":false,"required":false}]},{"id":9,"diagnosis":"Anemia ferropénica","symptoms":"«Tengo meses de cansancio; subo las escaleras y me falta el aire. Me mareo cuando me levanto rápido. Mi mamá dice que estoy pálida y traigo antojo de comer hielo todo el día. Se me cae mucho el pelo.»","choices":["Antibiótico para corregir anemia","Confirmar causa de deficiencia de hierro y reponer hierro según tolerancia y seguimiento","Transfusión rutinaria sin valorar gravedad"],"correct":1,"urgent":false,"medication":"Hierro oral o intravenoso según evaluación","clinicalNote":"Investigar la causa de la pérdida o deficiencia de hierro antes de atribuirla solo a la dieta.","rxOptions":[{"name":"Suplementación de hierro según evaluación","valid":true,"required":true},{"name":"Tratamiento de la causa del déficit de hierro","valid":true,"required":false},{"name":"Antibiótico como sustituto de la reposición de hierro","valid":false,"required":false}]},{"id":10,"diagnosis":"Dengue con signos de alarma","symptoms":"«Hace cuatro días me levanté con fiebre de casi 40 y me duele todo el cuerpo. Me arden los ojos cuando los muevo y me salieron ronchitas aquí en el pecho. Hoy ya me bajó la fiebre pero me duele la panza y no aguanto nada en el estómago.»","choices":["Ibuprofeno o aspirina para dolor y fiebre","Ingreso y vigilancia estrecha por signos de alarma; líquidos cuidadosamente ajustados","Alta sin control de hidratación"],"correct":1,"urgent":true,"medication":"Paracetamol si es apropiado para fiebre o dolor","clinicalNote":"Dengue con signos de alarma requiere vigilancia hospitalaria; evitar aspirina e ibuprofeno.","rxOptions":[{"name":"Paracetamol para molestias, si está indicado","valid":true,"required":true},{"name":"Líquidos ajustados y vigilancia hospitalaria","valid":true,"required":false},{"name":"Ibuprofeno o aspirina para dolor en dengue","valid":false,"required":false}]},{"id":11,"diagnosis":"Nefropatía diabética con enfermedad renal crónica G3b A3","symptoms":"«Llevo tres semanas con las piernas hinchadas y la orina sale con espuma. Estoy más cansada que antes y la presión me ha salido alta en la farmacia.»","choices":["Antiinflamatorios crónicos sin control renal","Suspender seguimiento de la función renal","Manejo renal y cardiovascular con control de potasio, función renal y albuminuria"],"correct":2,"urgent":false,"medication":"Tratamiento renoprotector individualizado","clinicalNote":"Valorar inhibidores SGLT2 y bloqueo del sistema renina-angiotensina según potasio y filtrado.","rxOptions":[{"name":"Terapia renoprotectora individualizada con control renal","valid":true,"required":true},{"name":"Control de presión y glucosa según situación clínica","valid":true,"required":false},{"name":"Antiinflamatorios crónicos sin vigilancia renal","valid":false,"required":false}]},{"id":12,"diagnosis":"Cetoacidosis diabética desencadenada por infección y omisión de insulina","symptoms":"«Tengo tres días con gripa y dejé de ponerme la insulina porque no comía. Ahora tengo mucha sed, orino cada rato, me duele la panza y respiro raro. Mi novia dice que huelo a manzana.»","choices":["Manejo hospitalario con fluidos, insulina y corrección de potasio guiada por laboratorio","Insulina sin revisar potasio","Solo hipoglucemiante oral y alta"],"correct":0,"urgent":true,"medication":"Insulina intravenosa y reposición de líquidos/electrolitos","clinicalNote":"Potasio de 3.2 mEq/L documentado: corregir hipopotasemia y diferir insulina hasta superar 3.5 mEq/L, bajo vigilancia hospitalaria.","rxOptions":[{"name":"Corrección de potasio antes de iniciar insulina IV; manejo hospitalario monitorizado","valid":true,"required":true},{"name":"Líquidos y reposición de potasio guiada por laboratorio","valid":true,"required":false},{"name":"Suspender insulina hasta desaparecer la cetosis","valid":false,"required":false}]},{"id":13,"diagnosis":"Exacerbación infecciosa de EPOC con acidosis respiratoria agudizada","symptoms":"«Llevo cinco días con más tos, la flema se puso verde y espesa, y hoy no puedo subir a mi casa sin pararme a descansar. Estoy usando el inhalador de rescate cada hora y no me compone.»","choices":["Broncodilatadores, corticoide y valorar ventilación no invasiva y antibiótico según indicación","Sedantes como tratamiento único","Oxígeno sin objetivos ni control de retención de CO₂"],"correct":0,"urgent":true,"medication":"Broncodilatadores inhalados y corticoide sistémico","clinicalNote":"Valorar antibióticos por datos de infección y ventilación no invasiva ante acidosis.","rxOptions":[{"name":"Broncodilatadores inhalados según respuesta clínica","valid":true,"required":true},{"name":"Corticoide sistémico y antibiótico solo si está indicado","valid":true,"required":false},{"name":"Sedante respiratorio como manejo único de la crisis","valid":false,"required":false}]},{"id":14,"diagnosis":"Insuficiencia cardiaca aguda descompensada con fracción de eyección reducida y perfil congestivo","symptoms":"«Llevo una semana con las piernas más hinchadas, me despierto ahogado a media noche y ya no aguanto acostado. Subí cuatro kilos de peso.»","choices":["Suspender vigilancia respiratoria","Administrar líquidos rápidamente pese a congestión","Diurético IV y monitorización de congestión, función renal y electrolitos"],"correct":2,"urgent":true,"medication":"Diurético de asa intravenoso","clinicalNote":"Requiere monitorizar congestión, presión arterial, función renal y electrolitos.","rxOptions":[{"name":"Diurético de asa IV con vigilancia hospitalaria","valid":true,"required":true},{"name":"Ajuste de tratamiento cardíaco tras estabilización","valid":true,"required":false},{"name":"Antiinflamatorios crónicos para eliminar la congestión","valid":false,"required":false}]},{"id":15,"diagnosis":"Hipotiroidismo primario manifiesto por tiroiditis de Hashimoto, con abandono del tratamiento","symptoms":"«Me siento lenta, tengo frío todo el tiempo, se me cae el pelo y subí seis kilos sin comer más. Y estoy estreñida.»","choices":["Antibiótico para corregir TSH","Suspender hormona tiroidea definitivamente","Reevaluar reposición de levotiroxina y controlar TSH en seguimiento"],"correct":2,"urgent":false,"medication":"Levotiroxina","clinicalNote":"Reiniciar o ajustar bajo supervisión y controlar TSH; considerar comorbilidades cardiacas.","rxOptions":[{"name":"Levotiroxina ajustada por evaluación y seguimiento","valid":true,"required":true},{"name":"Revisión de adherencia y control de TSH","valid":true,"required":false},{"name":"Antitiroideo para tratar hipotiroidismo","valid":false,"required":false}]},{"id":16,"diagnosis":"Fibrilación auricular permanente con indicación de anticoagulación oral y riesgo embólico alto","symptoms":"«Vengo porque mi hija leyó que hay medicamentos más cómodos que el Sintrom, sin tantos análisis. Y a veces se me olvida la pastilla.»","choices":["Valorar anticoagulación ajustada a edad, peso, función renal y riesgo hemorrágico","Aspirina como sustituto universal de anticoagulación","Dosis fija sin revisar función renal"],"correct":0,"urgent":false,"medication":"Anticoagulante oral indicado según perfil clínico","clinicalNote":"Elegir y ajustar según función renal, edad, interacciones y riesgo hemorrágico.","rxOptions":[{"name":"Anticoagulante oral indicado según riesgo y función renal","valid":true,"required":true},{"name":"Valoración del riesgo hemorrágico y adherencia","valid":true,"required":false},{"name":"Aspirina como sustituto automático de anticoagulación","valid":false,"required":false}]},{"id":17,"diagnosis":"Tromboembolismo pulmonar agudo con trombosis venosa profunda, de riesgo intermedio-bajo","symptoms":"«Desde ayer me falta el aire de repente y me duele aquí, del lado derecho, al respirar hondo. También se me hinchó la pantorrilla derecha y la siento caliente.»","choices":["Anticoagulación sin valorar sangrado o riñón","Solo analgésico y alta","Anticoagulación según función renal y riesgo; monitorización y estratificación"],"correct":2,"urgent":true,"medication":"Anticoagulante terapéutico","clinicalNote":"Estratificar gravedad, contraindicaciones y necesidad de ingreso.","rxOptions":[{"name":"Anticoagulación terapéutica si no hay contraindicaciones","valid":true,"required":true},{"name":"Vigilancia hospitalaria según estratificación de riesgo","valid":true,"required":false},{"name":"Antibiótico como único tratamiento de tromboembolia","valid":false,"required":false}]},{"id":18,"diagnosis":"Crisis aguda de gota en paciente con enfermedad renal crónica G4","symptoms":"«Anoche me desperté con el pie hecho bolas, no aguanto ni la sábana. Ya me había pasado otras veces, pero nunca tan fuerte.»","choices":["Antiinflamatorios a dosis altas sin valorar riñón","Tratar crisis de gota con opción compatible con enfermedad renal y revisar interacciones","Aumentar tiazida para controlar gota"],"correct":1,"urgent":false,"medication":"Corticoide de corta duración, si es apropiado","clinicalNote":"En enfermedad renal avanzada evitar AINE de rutina; valorar alternativas e interacciones.","rxOptions":[{"name":"Corticoide en ciclo corto cuando sea apropiado","valid":true,"required":true},{"name":"Alternativa antiinflamatoria compatible con enfermedad renal","valid":true,"required":false},{"name":"AINE en altas dosis sin considerar insuficiencia renal G4","valid":false,"required":false}]},{"id":19,"diagnosis":"Encefalopatía hepática grado II precipitada por estreñimiento y recaída alcohólica","symptoms":"«Mi esposa dice que amanecí hablando cosas sin sentido y que estoy muy dormido. No he ido al baño en cinco días.»","choices":["Dieta y alta sin valorar encefalopatía","Sedante para la confusión","Tratar desencadenante y usar lactulosa titulada con vigilancia clínica"],"correct":2,"urgent":true,"medication":"Lactulosa","clinicalNote":"Tratar precipitantes, vigilar hidratación y estado mental; valorar rifaximina en contextos indicados.","rxOptions":[{"name":"Lactulosa bajo vigilancia clínica","valid":true,"required":true},{"name":"Tratamiento del factor desencadenante y soporte hospitalario","valid":true,"required":false},{"name":"Sedante como tratamiento de la encefalopatía","valid":false,"required":false}]},{"id":20,"diagnosis":"Hemorragia digestiva alta por úlcera gástrica con vaso visible, en paciente con antiinflamatorios","symptoms":"«Vomité sangre dos veces y ahora hice del baño negro. Me mareo cuando me levanto y sudo frío.»","choices":["Antiinflamatorios para dolor gástrico","Solo antiácido oral y alta inmediata","Tratamiento endoscópico y supresión ácida IV con monitorización hospitalaria"],"correct":2,"urgent":true,"medication":"Inhibidor de bomba de protones intravenoso","clinicalNote":"Tras hemostasia endoscópica y monitorización; suspender AINE desencadenantes.","rxOptions":[{"name":"Inhibidor de bomba de protones intravenoso","valid":true,"required":true},{"name":"Hemostasia endoscópica y monitorización hospitalaria","valid":true,"required":false},{"name":"Continuar antiinflamatorios causantes sin valoración","valid":false,"required":false}]},{"id":21,"diagnosis":"Cetoacidosis diabética","symptoms":"Daniela llega caminando apoyada en su compañera de departamento. Está somnolienta, responde lento y entre pregunta y pregunta se queda mirando fijo. Respira profundo y rápido; al acercarse, el aliento tiene un olor dulce, parecido a acetona o fruta madura. Los ojos se ven hundidos y el pliegue de la piel del antebrazo se descuelga lento. Signos: 122 latidos ","choices":["Fluidoterapia, insulina IV y corrección de electrolitos en área monitorizada","Insulina sin revisar potasio","Antibiótico oral como único manejo"],"correct":0,"urgent":true,"medication":"Insulina intravenosa y líquidos con control de potasio","clinicalNote":"Cetoacidosis: tratamiento hospitalario monitorizado, no receta ambulatoria.","rxOptions":[{"name":"Insulina intravenosa en área monitorizada","valid":true,"required":true},{"name":"Líquidos IV y corrección de electrolitos guiadas por pruebas","valid":true,"required":false},{"name":"Suspender insulina durante la cetoacidosis","valid":false,"required":false}]},{"id":22,"diagnosis":"Infarto agudo de miocardio con elevación del ST de pared inferior","symptoms":"Ricardo entra caminando lento, con la mano derecha presionando el centro del pecho. La piel de la cara y el cuello está sudorosa y pálida; habla en frases cortas y se detiene a mitad de frase para respirar. Signos: 108 latidos por minuto, presión 148/92. Se queda inmóvil en la camilla, sin buscar ninguna posición que alivie; el dolor no cambia al respirar ho","choices":["Esperar resultados ambulatorios antes de actuar","Activar reperfusión urgente y tratamiento antitrombótico según protocolo y contraindicaciones","Solo analgésico y alta"],"correct":1,"urgent":true,"medication":"Antiagregación y anticoagulación según protocolo","clinicalNote":"Activar reperfusión urgente y revisar contraindicaciones.","rxOptions":[{"name":"Antiagregación hospitalaria según protocolo de infarto","valid":true,"required":true},{"name":"Anticoagulación indicada y reperfusión urgente","valid":true,"required":false},{"name":"Antibiótico en lugar de reperfusión coronaria","valid":false,"required":false}]},{"id":23,"diagnosis":"Embolia pulmonar de rama lobar derecha","symptoms":"Fernanda entra caminando, pero se detiene a mitad del consultorio para terminar la frase que estaba diciendo. Habla en frases cortas, se le nota el pulso en el cuello y prefiere quedarse de pie apoyada en la camilla a sentarse. Signos: 118 latidos por minuto, presión 112/70, respiración 24 por minuto, oxigenación 89 % con aire ambiente. No hay fiebre ni tos ","choices":["Reposo domiciliario sin valoración","Solo antibiótico para tromboembolismo","Anticoagulación tras estratificar riesgo y descartar contraindicaciones"],"correct":2,"urgent":true,"medication":"Anticoagulante terapéutico","clinicalNote":"Elegir según riesgo de sangrado, estabilidad hemodinámica y función renal.","rxOptions":[{"name":"Anticoagulación terapéutica tras valorar riesgos","valid":true,"required":true},{"name":"Monitorización y estratificación de gravedad","valid":true,"required":false},{"name":"Antitusivo como tratamiento de la embolia pulmonar","valid":false,"required":false}]},{"id":24,"diagnosis":"Meningitis bacteriana meningocócica","symptoms":"Eduardo llega sudando, camina despacio con la cabeza y el cuello rígidos, como si llevara un collar puesto. Evita la luz del consultorio girando el cuerpo antes que los ojos. Al quererle flexionar el cuello, las rodillas se le doblan (Brudzinski) y resiste la extensión de la pierna (Kernig). En tórax y abdomen se ven puntitos morados que no se borran al pres","choices":["Analgésico como tratamiento único","Esperar días a cultivo antes de tratar","Antibióticos IV urgentes y aislamiento indicado, con evaluación hospitalaria"],"correct":2,"urgent":true,"medication":"Antibiótico intravenoso inmediato, p. ej. ceftriaxona según protocolo","clinicalNote":"Meningitis meningocócica: aislamiento, atención urgente y evaluación de contactos.","rxOptions":[{"name":"Ceftriaxona u otro antibiótico IV según protocolo urgente","valid":true,"required":true},{"name":"Medidas de aislamiento y soporte hospitalario","valid":true,"required":false},{"name":"Analgésico como único tratamiento de la meningitis","valid":false,"required":false}]},{"id":25,"diagnosis":"Pancreatitis aguda alcohólica","symptoms":"Alejandra entra encorvada hacia adelante, con las manos presionando el estómago alto y los ojos apretados. Llega con una bolsa de vómito reciente. Prefiere quedarse de pie o sentada inclinada hacia adelante; el dolor no cambia al acostarse de lado ni al presionar el abdomen. Signos: 110 latidos por minuto, presión 104/68, temperatura 37.8. El abdomen se ve d","choices":["Líquidos masivos sin reevaluación","Hidratación guiada por respuesta, analgesia y vigilancia de complicaciones","Antibióticos sistemáticos sin infección"],"correct":1,"urgent":true,"medication":"Analgésico y líquidos intravenosos ajustados","clinicalNote":"No indicar antibiótico preventivo de rutina; reevaluar volumen y complicaciones.","rxOptions":[{"name":"Analgesia indicada y supervisada","valid":true,"required":true},{"name":"Líquidos IV guiados por respuesta y vigilancia","valid":true,"required":false},{"name":"Antibiótico rutinario sin sospecha de infección","valid":false,"required":false}]},{"id":26,"diagnosis":"Pielonefritis aguda derecha (infección urinaria alta no complicada)","symptoms":"Katia llega con un suéter puesto a pesar del calor del consultorio y trae un escalofrío reciente que le sacude los hombros. Al golpear suavemente con el borde de la mano la región lumbar derecha se encoge del dolor (Giordano positivo). Signos: 104 latidos por minuto, presión 108/70, temperatura 38.9. El abdomen está blando y sin puntos dolorosos; el bajo vie","choices":["Antifúngico sin evidencia","Antibiótico apropiado según urocultivo, resistencia local y alergias","Solo analgésico pese a fiebre renal"],"correct":1,"urgent":false,"medication":"Antibiótico sistémico guiado por urocultivo","clinicalNote":"Elegir según susceptibilidad, alergias y función renal; valorar gravedad.","rxOptions":[{"name":"Antibiótico sistémico guiado por urocultivo y resistencias","valid":true,"required":true},{"name":"Analgésico apropiado y control clínico","valid":true,"required":false},{"name":"Diurético como tratamiento antibacteriano principal","valid":false,"required":false}]},{"id":27,"diagnosis":"Anemia megaloblástica por deficiencia de vitamina B12","symptoms":"Bruno se sienta despacio y se apoya en el mostrador al levantarse. La palidez es visible en piel y conjuntivas; la lengua se ve lisa, brillante y roja (glositis). Al caminar por el consultorio hay una inestabilidad leve que compensa mirando el piso. Signos: 98 latidos por minuto, presión 104/64. La sensibilidad vibratoria en los tobillos está disminuida.","choices":["Reposición de vitamina B12 y búsqueda de la causa de deficiencia","Solo hierro sin investigar B12","Antibiótico prolongado"],"correct":0,"urgent":false,"medication":"Vitamina B12 oral en dosis terapéutica o intramuscular","clinicalNote":"La vía depende de la causa y de la afectación neurológica; investigar malabsorción.","rxOptions":[{"name":"Reposición de vitamina B12 según evaluación","valid":true,"required":true},{"name":"Investigación de la causa y seguimiento neurológico","valid":true,"required":false},{"name":"Hierro como único tratamiento de la carencia B12","valid":false,"required":false}]},{"id":28,"diagnosis":"Enfermedad de Graves (hipertiroidismo autoinmune)","symptoms":"Monserrat se sienta y no deja de mover las manos; al extenderlas hay un temblor fino y constante. La piel está cálida y húmeda. Los ojos se ven prominentes con la esclera visible entre el iris y el párpado superior, y al mirar hacia abajo el párpado se retrasa. En el cuello se palpa una tiroides aumentada de tamaño, lisa y sin dolor, que asciende con la degl","choices":["Antitiroideo y control sintomático según evaluación y contraindicaciones","Levotiroxina para hipertiroidismo activo","Suspender seguimiento de hemograma e hígado"],"correct":0,"urgent":false,"medication":"Antitiroideo, p. ej. metimazol, si está indicado","clinicalNote":"Evaluar embarazo, contraindicaciones, hemograma, hígado y control de síntomas.","rxOptions":[{"name":"Metimazol u otro antitiroideo si está indicado","valid":true,"required":true},{"name":"Control sintomático si está indicado","valid":true,"required":false},{"name":"Levotiroxina como tratamiento del hipertiroidismo activo","valid":false,"required":false}]},{"id":29,"diagnosis":"Tuberculosis pulmonar","symptoms":"Ismael tose dos veces durante la presentación de la ficha; la tos seca primero y luego con flema delgada que se lleva en un pañuelo. Está adelgazado, con ropa amplia que no le queda de esta semana. Signos: 94 latidos por minuto, presión 110/70, temperatura 37.4. A la auscultación hay estertores en el vértice del pulmón derecho; el resto del examen es normal.","choices":["Suspender tratamiento al mejorar tos","Tratamiento combinado antituberculoso supervisado y notificación según normativa","Monoterapia con un antibiótico"],"correct":1,"urgent":false,"medication":"Esquema combinado antituberculoso según programa local","clinicalNote":"Tratamiento supervisado con seguimiento, pruebas de sensibilidad y salud pública.","rxOptions":[{"name":"Esquema combinado antituberculoso supervisado","valid":true,"required":true},{"name":"Seguimiento de adherencia y evaluación de efectos adversos","valid":true,"required":false},{"name":"Antibiótico aislado como sustituto del esquema combinado","valid":false,"required":false}]},{"id":30,"diagnosis":"Hepatotoxicidad por paracetamol (sobredosis escalonada)","symptoms":"Adrián llega con la mejilla derecha inflamada por la extracción dental, pálido y con una somnolencia leve que su madre comenta («hoy está despistado»). A la palpación del hipocondrio derecho hay dolor sin defensa ni rebote; en las escleras se aprecia un tinte amarillo tenue. Signos: 94 latidos por minuto, presión 110/70, temperatura 37.1.","choices":["Dar de alta sin controlar función hepática","Solo antiemético sin antídoto","Antídoto N-acetilcisteína y atención toxicológica urgente con pruebas seriadas"],"correct":2,"urgent":true,"medication":"N-acetilcisteína","clinicalNote":"Urgencia toxicológica; evaluar concentración, tiempos de exposición y función hepática.","rxOptions":[{"name":"N-acetilcisteína según protocolo toxicológico urgente","valid":true,"required":true},{"name":"Monitorización hepática y soporte hospitalario","valid":true,"required":false},{"name":"Paracetamol adicional para tratar la sobredosis","valid":false,"required":false}]}];
 const idx=Array.isArray(st.order)?st.order[st.index]:undefined;
 if(!Number.isInteger(idx)||!data[idx]){if(root)root.remove();return;}
 const p=data[idx];
 const correct=!!(st.answered&&st.selectedChoice!==undefined&&st.feedback==='CORRECTO');
 if(!st._hhRxDelivered)st._hhRxDelivered={};
 if(!correct||st._hhRxDelivered[idx]){if(root)root.remove();return;}
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 if(!root){root=document.createElement('div');root.id=ID;root.dataset.hhRecipe='';document.body.appendChild(root);}
 root.style.cssText='position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;background:#09121e;color:#34251c;font-family:monospace;pointer-events:auto;box-sizing:border-box;padding:clamp(7px,2vw,18px);';
 // The modal owns its UI state. No every-frame innerHTML replacements: clicks remain reliable.
 if(root._hhRxUi&&root._hhRxUi.caseId===idx)return;
 root._hhRxUi={caseId:idx,plan:null,selected:[],signed:false,error:'',success:false};
 const ui=root._hhRxUi;
 function play(name){try{const au=runtimeScene.getGame()._medAudio;if(au&&au.sound===false)return;
  gdjs.evtTools.sound.playSound(runtimeScene,name,false,Math.max(0,Math.min(100,Number(au&&au.effectsVolume)||60)),1);
 }catch(_e){/* Audio is optional; controls remain functional. */}}
 function render(){
  if(!root.isConnected||root._hhRxUi!==ui)return;
  const options=p.rxOptions;
  const choiceButtons=p.choices.map((t,i)=>`<button type="button" class="rxoption ${ui.plan===i?'active':''}" data-pick="${i}" aria-pressed="${ui.plan===i}" ${ui.signed?'disabled':''}><span>${ui.plan===i?'☑':'□'}</span> ${esc(t)}</button>`).join('');
  const medications=options.map((o,i)=>`<button type="button" class="rxoption ${ui.selected.includes(i)?'active':''}" data-med="${i}" aria-pressed="${ui.selected.includes(i)}" ${ui.signed?'disabled':''}><span>${ui.selected.includes(i)?'☑':'□'}</span> ${esc(o.name)}</button>`).join('');
  root.innerHTML=`<style>
   #${ID} *{box-sizing:border-box}#${ID} .rxpaper{width:min(1010px,98vw);max-height:94vh;overflow:auto;background:#f3d4a0;border:8px solid #a66c3c;outline:4px solid #543323;box-shadow:12px 12px 0 #070d15,inset 0 0 0 5px #f9e6bd;padding:18px 21px;image-rendering:pixelated;color:#34251c}
   #${ID} h2{text-align:center;margin:6px 0 13px;font-size:clamp(17px,2.7vw,25px);color:#253c58;border-bottom:4px double #8d6545;padding-bottom:12px}
   #${ID} h3{margin:4px 0 10px;font-size:clamp(13px,1.6vw,16px);color:#33465c}
   #${ID} .rxinfo,#${ID} .rxnotes{border:3px solid #c69a65;background:#f9e5bf;padding:11px;font-size:clamp(11px,1.3vw,13px);line-height:1.5;overflow-wrap:anywhere}
   #${ID} .rxgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:13px}
   #${ID} .rxoption{display:block;width:100%;text-align:left;cursor:pointer;font:700 clamp(11px,1.2vw,13px)/1.42 monospace;background:#fff0cf;border:3px solid #b58c5f;color:#34251c;padding:9px 10px;margin:7px 0;white-space:normal}
   #${ID} .rxoption.active{background:#d4edb3;border-color:#43824d;box-shadow:inset 0 0 0 2px #fff}
   #${ID} .rxoption:hover:not(:disabled){background:#fff8e7;border-color:#80552e}#${ID} .rxoption:focus-visible,#${ID} .rxbtn:focus-visible{outline:3px solid #235ea7;outline-offset:2px}
   #${ID} .rxoption:disabled{cursor:default;opacity:.85}
   #${ID} .rxactions{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:13px;border-top:3px dashed #aa805a;padding-top:12px}
   #${ID} .rxbtn{cursor:pointer;background:#326a43;color:#fff7df;border:4px solid #1c4029;padding:11px 15px;box-shadow:4px 4px 0 #614b35;font:700 13px monospace}
   #${ID} .rxbtn:disabled{background:#827d70;border-color:#6b665c;opacity:.7;cursor:not-allowed}
   #${ID} .rxsign{background:#fff3d8;border:3px solid #9b7958;padding:9px;min-width:144px;text-align:center;font-size:12px}
   #${ID} .rxmessage{min-height:26px;font-weight:bold;font-size:12px;margin-top:10px;line-height:1.45}
   #${ID} .rxwarn{color:#993827;font-weight:bold}
   @media(max-width:650px){#${ID} .rxpaper{padding:10px;border-width:5px}#${ID} .rxgrid{grid-template-columns:1fr}#${ID} .rxoption{padding:8px}#${ID} .rxactions{justify-content:center}}
   </style><main class="rxpaper" role="dialog" aria-modal="true" aria-label="Receta médica pixel art">
   <h2>✚ RECETA MÉDICA · MedQuest</h2>
   <div class="rxinfo"><b>CASO ${p.id} · DIAGNÓSTICO:</b> ${esc(p.diagnosis)}<div style="font-size:11px;margin-top:5px">${esc(p.symptoms)}</div></div>
   <div class="rxgrid"><section><h3>1. Selecciona el plan clínico</h3>${choiceButtons}</section>
   <section><h3>2. Agrega medicamentos y medidas al expediente</h3><div style="font-size:11px">Puedes marcar más de una opción, según el caso.</div>${medications}</section></div>
   <section class="rxnotes" style="margin-top:12px"><b>INDICACIONES EDUCATIVAS:</b> ${esc(ui.signed?p.medication:'Selecciona una opción adecuada antes de firmar.')}
   <p style="margin:5px 0">${esc(p.clinicalNote)}</p>
   ${p.urgent?'<p class="rxwarn">⚠ Atención hospitalaria urgente: no es una receta de alta domiciliaria.</p>':''}
   <div style="font-size:11px">Simulación académica. Sin dosis personalizadas; no usar como indicación médica real.</div></section>
   <div class="rxmessage" role="status" aria-live="polite" style="color:${ui.error?'#9c362a':'#346640'}">${esc(ui.error||'Elige el plan y al menos el manejo principal, firma y entrega.')}</div>
   <div class="rxactions"><div class="rxsign">Firma del médico<div style="font-size:19px;color:#234766;font-weight:bold">${ui.signed?esc('Dr. '+(game._hhDoctorName||'H'))+' ✓':'____________'}</div></div>
   <button type="button" id="rx-sign" class="rxbtn" ${ui.signed?'disabled':''}>✍ ${ui.signed?'FIRMADA':'FIRMAR'}</button>
   <button type="button" id="rx-deliver" class="rxbtn" ${!ui.signed?'disabled':''}>✓ ENTREGAR RECETA</button></div>
   </main>`;
  root.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{if(ui.signed)return;ui.plan=Number(b.dataset.pick);ui.error='';play('ui_click.wav');render();});
  root.querySelectorAll('[data-med]').forEach(b=>b.onclick=()=>{if(ui.signed)return;const i=Number(b.dataset.med);ui.selected=ui.selected.includes(i)?ui.selected.filter(v=>v!==i):ui.selected.concat(i);ui.error='';play('ui_click.wav');render();});
  root.querySelector('#rx-sign').onclick=()=>{
   if(ui.signed)return;
   if(ui.plan===null){ui.error='✗ Elige primero un plan clínico.';play('ui_error.wav');render();return;}
   if(ui.plan!==p.correct){ui.error='✗ Plan clínico inadecuado. '+p.clinicalNote;play('ui_error.wav');render();return;}
   if(!ui.selected.some(i=>options[i]&&options[i].required)) {ui.error='✗ Falta el medicamento o manejo principal de este caso.';play('ui_error.wav');render();return;}
   if(ui.selected.some(i=>!options[i]||!options[i].valid)){ui.error='✗ Hay una medida que no corresponde a este diagnóstico. '+p.clinicalNote;play('ui_error.wav');render();return;}
   ui.signed=true;ui.error='✓ Receta firmada. Ya puedes entregarla.';play('ui_confirm.wav');render();
  };
  root.querySelector('#rx-deliver').onclick=()=>{
   if(!ui.signed||st._hhRxDelivered[idx])return;
   st._hhRxDelivered[idx]=true;
   st._hhPrescriptionScores=st._hhPrescriptionScores||{};st._hhPrescriptionScores[idx]=1;
   st._hhRxOpen=false;st.panel=false;play('ui_confirm.wav');root.remove();
  };
 }
 render();
})();
};
gdjs.w_95pantalla_95juegoCode.userFunc0x1714fc0 = function GDJSInlineCode(runtimeScene) {
"use strict";
// MedQuest: ajuste de interfaz de pausa/resultados, sin crear escenas.
(function(){if(typeof document==='undefined')return;
 const st=runtimeScene.getGame()._clinic,pa=runtimeScene._hospitalPause;
 if(!st||st.scene!==runtimeScene)return;
 const blocked=!!(st.done||st._hhRxOpen||(pa&&pa.active)||runtimeScene._pauseActive);
 const results=!!st.done;
 // Solo controles auxiliares fuera del pergamino. Se restablecen al continuar/reintentar.
 const ids=['hh-save-hud-v1','hh-medical-extension','hh-progression-root','hh-triple-expansion','hh-interrogatorio-caso-v1','hh-tests-med-v1','hh-extra-hud'];
 for(const id of ids){const node=document.getElementById(id);if(!node)continue;
  if(node.dataset.hhUiBefore===undefined)node.dataset.hhUiBefore=node.style.visibility||'';
  node.style.visibility=blocked?'hidden':node.dataset.hhUiBefore;
 }
 // Detectar únicamente controles laterales y de esquina que se dibujan sobre el canvas.
 const canvas=document.querySelector('canvas');if(!canvas)return;
 const rect=canvas.getBoundingClientRect();
 for(const el of document.querySelectorAll('button,[role="button"]')){
  if(el.closest('[data-r="retry"],[data-r="menu"]'))continue;
  if(st.resultsPanel&&st.resultsPanel.contains(el))continue;
  if(pa&&pa.panel&&pa.panel.contains(el))continue;
  const label=(el.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
  if(!/^(?:guardar|jornada|casos y desafíos|herramientas médicas|estadísticas(?:\s*[·•-].*)?)$/.test(label))continue;
  const b=el.getBoundingClientRect();
  if(b.width===0||b.height===0)continue;
  if(b.left<rect.left-10||b.right>rect.right+10||b.top<rect.top-10||b.bottom>rect.bottom+10)continue;
  if(el.dataset.hhUiBefore===undefined)el.dataset.hhUiBefore=el.style.visibility||'';
  el.style.visibility=blocked?'hidden':el.dataset.hhUiBefore;
 }
})();
};
gdjs.w_95pantalla_95juegoCode.userFunc0x17e5a00 = function GDJSInlineCode(runtimeScene) {
// MedQuest | ETAPA 1: interfaz ordenada y controles auxiliares responsivos.
// No recrea botones ni sustituye sus handlers: solo modifica su presentación.
(function () {
  if (typeof document === 'undefined') return;
  const game = runtimeScene.getGame();
  const st = game._clinic;
  if (!st || st.scene !== runtimeScene) return;
  const canvas = document.querySelector('canvas');
  if (!canvas) return;
  const r = canvas.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return;
  const scale = Math.min(r.width / 1654, r.height / 896);
  const px = value => Math.max(0, value * scale).toFixed(2) + 'px';
  const place = (el, x, y, w, h) => {
    if (!el) return;
    const css = el.style;
    css.position = 'fixed';
    css.left = (r.left + x * scale) + 'px';
    css.top = (r.top + y * scale) + 'px';
    css.width = px(w);
    css.height = px(h);
    css.right = 'auto';
    css.bottom = 'auto';
    css.margin = '0';
    css.transform = 'none';
    css.boxSizing = 'border-box';
  };
  const theme = (el, kind) => {
    if (!el) return;
    const css = el.style;
    css.boxSizing = 'border-box';
    css.border = Math.max(2, Math.round(scale * 3)) + 'px solid #d7ad60';
    css.borderRadius = px(4);
    css.background = kind === 'gold' ? '#d5ab62' : '#193e58';
    css.color = kind === 'gold' ? '#192f42' : '#f4e3bf';
    css.boxShadow = '0 ' + px(3) + ' 0 #0d1a28';
    css.fontFamily = 'monospace';
    css.fontWeight = '700';
    css.fontSize = px(12);
    css.lineHeight = '1.2';
    css.whiteSpace = 'pre-line';
    css.textAlign = 'center';
    css.padding = '0 ' + px(6);
    css.display = css.display === 'none' ? 'none' : 'flex';
    css.alignItems = 'center';
    css.justifyContent = 'center';
    css.overflow = 'hidden';
    css.cursor = 'pointer';
    css.pointerEvents = 'auto';
    if (el.dataset.hhControlPolish !== '1') {
      el.dataset.hhControlPolish = '1';
      css.transition = 'filter .12s ease, box-shadow .12s ease';
      el.addEventListener('mouseenter', () => {el.style.filter = 'brightness(1.13)';});
      el.addEventListener('mouseleave', () => {el.style.filter = '';});
      el.addEventListener('focus', () => {el.style.outline = '2px solid #fff0b8';});
      el.addEventListener('blur', () => {el.style.outline = '';});
    }
  };
  const casesRoot = document.getElementById('hh-triple-expansion');
  const cases = casesRoot && casesRoot.querySelector(':scope > [data-open]');
  const stats = document.getElementById('hh-extra-hud');
  const journalRoot = document.getElementById('hh-progression-root');
  const journal = journalRoot && journalRoot.querySelector(':scope > button');
  const saveRoot = document.getElementById('hh-save-hud-v1');
  const save = saveRoot && saveRoot.querySelector(':scope > button');
  const medicalRoot = document.getElementById('hh-medical-extension');
  const medical = medicalRoot && medicalRoot.querySelector(':scope > [data-open]');

  // Tres filas que respetan la zona SALIR y el marco original del consultorio.
  place(cases, 18, 175, 190, 45); theme(cases, 'gold');
  place(stats, 215, 175, 176, 45); theme(stats, 'gold');
  if (stats) {
    // Mantener información crítica sin provocar escrituras innecesarias por fotograma.
    const label = stats.textContent || '';
    const extra = game._hhExtra || game._hhEnhancements || {};
    let desired = '';
    if (/PACIENTE CR[IÍ]TICO/i.test(label)) desired = '⚠ CRÍTICO\nESTADÍSTICAS';
    else if (/EMERGENCIA/i.test(label)) desired = '⚠ EMERGENCIA\nESTADÍSTICAS';
    else if (/DESAF[IÍ]O/i.test(label)) desired = '★ DESAFÍO\nESTADÍSTICAS';
    else desired = '★ ESTADÍSTICAS\n' + (Number(st._hhUnifiedPoints) || 0) + ' PTS';
    if (label !== desired) stats.textContent = desired;
    stats.title = 'Consultar estadísticas del hospital';
    stats.setAttribute('aria-label', 'Estadísticas, ' + (Number(st._hhUnifiedPoints) || 0) + ' puntos');
    stats.style.zIndex = '2147483000';
  }
  place(journalRoot, 18, 227, 110, 44);
  if (journal) {
    journal.style.position = 'absolute';
    journal.style.left = journal.style.top = '0';
    journal.style.width = journal.style.height = '100%';
    theme(journal, 'blue');
  }
  place(saveRoot, 136, 227, 154, 44);
  if (saveRoot) {
    saveRoot.style.pointerEvents = 'none';
    saveRoot.style.zIndex = '2147483000';
  }
  if (save) {
    save.style.position = 'absolute';
    save.style.left = save.style.top = '0';
    save.style.width = save.style.height = '100%';
    theme(save, 'blue');
  }
  place(medical, 18, 279, 272, 44); theme(medical, 'blue');
  if (medical) medical.style.zIndex = '2';
  // Guardar presenta el mensaje en la zona central superior, no sobre CONSULTORIO.
  const saveNote = saveRoot && saveRoot.querySelector('span');
  if (saveNote) {
    saveNote.style.position = 'fixed';
    saveNote.style.left = (r.left + r.width * .30) + 'px';
    saveNote.style.top = (r.top + 115 * scale) + 'px';
    saveNote.style.width = 'max-content';
    saveNote.style.maxWidth = px(450);
    saveNote.style.fontSize = px(13);
    saveNote.style.whiteSpace = 'normal';
    saveNote.style.pointerEvents = 'none';
    saveNote.style.zIndex = '2147483640';
  }
  // Detectar paneles abiertos: los botones auxiliares no deben flotar encima.
  const modalOpen = id => {
    const root = document.getElementById(id);
    const modal = root && root.querySelector('[data-modal], [data-panel]');
    return !!(modal && modal.style.display !== 'none' && getComputedStyle(modal).display !== 'none');
  };
  const openCase = modalOpen('hh-triple-expansion');
  const openMedical = modalOpen('hh-medical-extension');
  const openJournal = modalOpen('hh-progression-root');
  const openTests = modalOpen('hh-tests-med-v1');
  const openQuestions = !!document.getElementById('hh-interrogatorio-caso-v1');
  const anyModal = runtimeScene._medQuestConsultModalOpen = openCase || openMedical || openJournal || openTests || openQuestions;
  const locked = Boolean(st.done || st._hhRxOpen || (runtimeScene._hospitalPause && runtimeScene._hospitalPause.active) || runtimeScene._pauseActive);
  // Si un panel está abierto, conservar el control que permite cerrarlo.
  const setVisibility = (el, hidden) => {
    if (!el) return;
    el.style.visibility = hidden ? 'hidden' : '';
  };
  if (anyModal || locked) {
    setVisibility(cases, locked || (anyModal && !openCase));
    setVisibility(stats, true);
    setVisibility(journal, true);
    setVisibility(save, true);
    setVisibility(medical, locked || (anyModal && !openMedical));
  } else {
    // El controlador previo de pausa/resultados establece visibilidad en cada frame.
    // No forzar la visibilidad de paneles con display:none.
    [cases, stats, journal, save, medical].forEach(el => setVisibility(el, false));
  }
  // Reacciones: espacio legible sobre el marco inferior, sin invadir el escritorio.
  const reaction = casesRoot && casesRoot.querySelector('[data-reaction]');
  if (reaction) {
    const css = reaction.style;
    css.visibility = anyModal || locked ? 'hidden' : '';
    css.position = 'fixed';
    css.left = (r.left + 819 * scale) + 'px';
    css.top = (r.top + 612 * scale) + 'px';
    css.bottom = 'auto';
    css.width = px(600);
    css.maxWidth = px(600);
    css.maxHeight = px(48);
    css.minHeight = px(28);
    css.transform = 'translateX(-50%)';
    css.boxSizing = 'border-box';
    css.fontSize = px(12);
    css.lineHeight = '1.17';
    css.textAlign = 'center';
    css.whiteSpace = 'normal';
    css.overflowWrap = 'break-word';
    css.overflow = 'hidden';
    css.padding = px(5) + ' ' + px(9);
    css.borderRadius = px(4);
    css.pointerEvents = 'none';
    css.visibility = (locked || anyModal) ? 'hidden' : '';
  }
  const toast = document.getElementById('hh-progression-toast');
  if (toast) {
    toast.style.top = (r.top + 114 * scale) + 'px';
    toast.style.bottom = 'auto';
    toast.style.left = (r.left + 820 * scale) + 'px';
    toast.style.maxWidth = px(580);
    toast.style.fontSize = px(12);
    toast.style.transform = 'translateX(-50%)';
  }
})();
};
gdjs.w_95pantalla_95juegoCode.userFunc0x17e5a90 = function GDJSInlineCode(runtimeScene) {
"use strict";
if (typeof document === 'undefined') return;
const scene = runtimeScene;
const game = scene.getGame();
const input = gdjs.evtTools.input;
const x = input.getCursorX(scene, '', 0);
const y = input.getCursorY(scene, '', 0);
const clinic = game._clinic;
const blocked = scene._hospitalPause?.active || clinic?.done || clinic?._hhRxOpen ||
  scene._medQuestConsultModalOpen || document.getElementById('hh-extra-panel');
const button = !blocked && ['NewSprite', 'NewSprite2', 'NewSprite3']
  .map(name => scene.getObjects(name)[0])
  .find(o => o?.isVisible() && x >= o.getX() && x <= o.getX()+o.getWidth() &&
    y >= o.getY() && y <= o.getY()+o.getHeight());
let outline = scene._medQuestHoverOutline;
if (!button) {
  if (outline) outline.hidden = true;
  return;
}
const canvas = game.getRenderer().getCanvas?.() || document.querySelector('canvas');
if (!canvas) return;
if (!outline) {
  outline = scene._medQuestHoverOutline = document.createElement('div');
  outline.setAttribute('aria-hidden', 'true');
  outline.style.cssText = 'position:fixed;box-sizing:border-box;pointer-events:none;z-index:9000;border:4px solid #ffe048;border-radius:4px;box-shadow:0 0 0 2px #573800, inset 0 0 0 1px #fff5ac';
  document.body.appendChild(outline);
  if (!game._medQuestHoverCleanup) {
    game._medQuestHoverCleanup = true;
    gdjs.callbacksRuntimeSceneUnloaded.push(unloaded => unloaded._medQuestHoverOutline?.remove());
  }
}
const layer = scene.getLayer('');
const a = layer.convertInverseCoords(button.getX(), button.getY(), 0, [0,0]);
const b = layer.convertInverseCoords(button.getX()+button.getWidth(), button.getY()+button.getHeight(), 0, [0,0]);
const r = canvas.getBoundingClientRect();
const sx = r.width / game.getGameResolutionWidth();
const sy = r.height / game.getGameResolutionHeight();
const pressed = input.isMouseButtonPressed(scene, 'Left');
outline.hidden = false;
Object.assign(outline.style, {
  left: (r.left + a[0]*sx - 2) + 'px', top: (r.top + a[1]*sy - 2) + 'px',
  width: ((b[0]-a[0])*sx+4) + 'px', height: ((b[1]-a[1])*sy+4) + 'px',
  borderWidth: (pressed && game._medAudio?.animations !== false ? 3 : 4) + 'px'
});
};
gdjs.w_95pantalla_95juegoCode.userFunc0x1804a90 = function GDJSInlineCode(runtimeScene) {
"use strict";
if(typeof document==='undefined'||runtimeScene._hhLeavingClinic)return;
const game=runtimeScene.getGame(),state=game._clinic;
if(state?.scene!==runtimeScene||!state.done||runtimeScene._pauseActive)return;
if(!runtimeScene._hhResultsReady){runtimeScene._hhResultsReady=true;return;}
game._hhUnifiedScore();
const save=runtimeScene._hhFinishSave;
const saved=Boolean(save?.());
let hasSlot=false;
try {
  const slots=JSON.parse(localStorage.getItem('hospitalH_save_slots_v1')||'[]');
  hasSlot=Boolean(slots[game._hhSlot]);
}catch(e){}
game._hhResults={state,save,hasSlot,saved};
runtimeScene._hhLeavingClinic=true;
runtimeScene._hhDestroyQuiz?.();
for(const id of ['hh-save-hud-v1','hh-stats-panel','hh-stats-button','hh-extra-hud','hh-extra-panel','hh-extra-toast','hh-medical-extension','hh-progression-root','hh-progression-toast','hh-triple-expansion','hh-interrogatorio-caso-v1','hh-interrogatorio-fondo-v2','hh-tests-med-v1','hh-recetario-clinico-v1']){
  document.getElementById(id)?.remove();
}
gdjs.evtTools.runtimeScene.replaceScene(runtimeScene,'w_resultados',false);
};
gdjs.w_95pantalla_95juegoCode.eventsList0 = function(runtimeScene) {

{


gdjs.w_95pantalla_95juegoCode.userFunc0x1804b38(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0x8dbff8(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xdbed48(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xf705f0(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xd02210(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xa167f0(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0x17153e0(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xdf1940(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xa71e50(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.w_95pantalla_95juegoCode.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.w_95pantalla_95juegoCode.mapOfGDgdjs_9546w_959595pantalla_959595juegoCode_9546GDNewSprite4Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(gdjs.VariablesContainer.badVariable) == 0;
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_menu", false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_menu", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xeefcf8(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xea2a18(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xa0b0e8(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0x1714c50(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xa1d238(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xb15fe0(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xef1720(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xfb2320(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xf0d668(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xf3d6a8(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xe41ea0(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xa438a0(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0xaff8d0(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0x1714fc0(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0x17e5a00(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0x17e5a90(runtimeScene);

}


{


gdjs.w_95pantalla_95juegoCode.userFunc0x1804a90(runtimeScene);

}


};

gdjs.w_95pantalla_95juegoCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.w_95pantalla_95juegoCode.GDw_9595pantalla_9595juegoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDw_9595pantalla_9595juegoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSpriteObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSpriteObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite2Objects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite2Objects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite3Objects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite3Objects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDtxt_9595cronometroObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDtxt_9595cronometroObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite4Objects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite4Objects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite5Objects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite5Objects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595tituloObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595tituloObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595casoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595casoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595aObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595aObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595bObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595bObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595cObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595cObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595resultadoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595resultadoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595progresoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595progresoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDExpedientePergaminoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDExpedientePergaminoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595cerrarObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595cerrarObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDMenuPausaHospitalObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDMenuPausaHospitalObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Telefono_9595VibracionObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Telefono_9595VibracionObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Monitor_9595PulsoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Monitor_9595PulsoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Reloj_9595MedicoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Reloj_9595MedicoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Marco_9595Ventanilla_9595FrontalObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Marco_9595Ventanilla_9595FrontalObjects2.length = 0;

gdjs.w_95pantalla_95juegoCode.eventsList0(runtimeScene);
gdjs.w_95pantalla_95juegoCode.GDw_9595pantalla_9595juegoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDw_9595pantalla_9595juegoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSpriteObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSpriteObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite2Objects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite2Objects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite3Objects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite3Objects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDtxt_9595cronometroObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDtxt_9595cronometroObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite4Objects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite4Objects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite5Objects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDNewSprite5Objects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595tituloObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595tituloObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595casoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595casoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595aObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595aObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595bObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595bObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595cObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595cObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595resultadoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595resultadoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595progresoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595progresoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDExpedientePergaminoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDExpedientePergaminoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595cerrarObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDmed_9595cerrarObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDMenuPausaHospitalObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDMenuPausaHospitalObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Telefono_9595VibracionObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Telefono_9595VibracionObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Monitor_9595PulsoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Monitor_9595PulsoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Reloj_9595MedicoObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Reloj_9595MedicoObjects2.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Marco_9595Ventanilla_9595FrontalObjects1.length = 0;
gdjs.w_95pantalla_95juegoCode.GDHH_9595Marco_9595Ventanilla_9595FrontalObjects2.length = 0;


return;

}

gdjs['w_95pantalla_95juegoCode'] = gdjs.w_95pantalla_95juegoCode;
