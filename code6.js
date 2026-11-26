gdjs.w_95creditosCode = {};
gdjs.w_95creditosCode.localVariables = [];
gdjs.w_95creditosCode.idToCallbackMap = new Map();
gdjs.w_95creditosCode.GDfondoObjects1= [];
gdjs.w_95creditosCode.GDfondoObjects2= [];
gdjs.w_95creditosCode.GDlb_9595creditosObjects1= [];
gdjs.w_95creditosCode.GDlb_9595creditosObjects2= [];
gdjs.w_95creditosCode.GDNewSpriteObjects1= [];
gdjs.w_95creditosCode.GDNewSpriteObjects2= [];
gdjs.w_95creditosCode.GDbtn_9595atrasObjects1= [];
gdjs.w_95creditosCode.GDbtn_9595atrasObjects2= [];
gdjs.w_95creditosCode.GDlb_9595titulo_9595creditosObjects1= [];
gdjs.w_95creditosCode.GDlb_9595titulo_9595creditosObjects2= [];
gdjs.w_95creditosCode.GDlb_9595sobre_9595el_9595juegoObjects1= [];
gdjs.w_95creditosCode.GDlb_9595sobre_9595el_9595juegoObjects2= [];
gdjs.w_95creditosCode.GDlb_9595datos_9595academicosObjects1= [];
gdjs.w_95creditosCode.GDlb_9595datos_9595academicosObjects2= [];
gdjs.w_95creditosCode.GDlb_9595creditos_9595anteriorObjects1= [];
gdjs.w_95creditosCode.GDlb_9595creditos_9595anteriorObjects2= [];
gdjs.w_95creditosCode.GDlb_9595creditos_9595siguienteObjects1= [];
gdjs.w_95creditosCode.GDlb_9595creditos_9595siguienteObjects2= [];
gdjs.w_95creditosCode.GDlb_9595creditos_9595paginaObjects1= [];
gdjs.w_95creditosCode.GDlb_9595creditos_9595paginaObjects2= [];
gdjs.w_95creditosCode.GDlb_9595agradecimientosObjects1= [];
gdjs.w_95creditosCode.GDlb_9595agradecimientosObjects2= [];


gdjs.w_95creditosCode.userFunc0xaff8d0 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95creditosCode.userFunc0x1714fc0 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95creditosCode.userFunc0xdbeca8 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-save-hud-v1');if(e)e.remove();const p=document.getElementById('hh-slot-selection-v2');if(p)p.remove();}
};
gdjs.w_95creditosCode.userFunc0xf705f0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-slot-selection-v2');if(e)e.remove()}
};
gdjs.w_95creditosCode.userFunc0xf3d3f0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const x=document.getElementById('hh-save-hud-v1');if(x)x.remove();}
};
gdjs.w_95creditosCode.userFunc0x15939d0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const x=document.getElementById('hh-save-menu-v1');if(x)x.remove();}
};
gdjs.w_95creditosCode.userFunc0xf709d0 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const g=document.getElementById('hh-help-guide-v1');if(g)g.remove();}
};
gdjs.w_95creditosCode.userFunc0xa1cf40 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-help-guide-v1');if(e)e.remove();}
};
gdjs.w_95creditosCode.userFunc0x1714c50 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const el=document.getElementById('hh-progression-root');if(el)el.remove();}
};
gdjs.w_95creditosCode.userFunc0xa1d238 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){const e=document.getElementById('hh-triple-expansion');if(e)e.remove();}
};
gdjs.w_95creditosCode.userFunc0xfb2320 = function GDJSInlineCode(runtimeScene) {
if(typeof document!=='undefined'){for(const id of ['hh-extra-hud','hh-extra-panel','hh-extra-toast','hh-stats-button','hh-stats-panel']){const el=document.getElementById(id);if(el)el.remove();}}
};
gdjs.w_95creditosCode.userFunc0xf0d668 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95creditosCode.userFunc0xd41510 = function GDJSInlineCode(runtimeScene) {
// MedQuest: animacion consistente desde la primera visita al menu.
// Un solo controlador por escena. Conserva sprites originales, eventos y navegacion.
(function () {
  const scene=runtimeScene;
  const targets=["btn_atras"];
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
gdjs.w_95creditosCode.mapOfGDgdjs_9546w_959595creditosCode_9546GDbtn_95959595atrasObjects1Objects = Hashtable.newFrom({"btn_atras": gdjs.w_95creditosCode.GDbtn_9595atrasObjects1});
gdjs.w_95creditosCode.userFunc0xe41ea0 = function GDJSInlineCode(runtimeScene) {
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
gdjs.w_95creditosCode.userFunc0xe41f18 = function GDJSInlineCode(runtimeScene) {
// Limpieza de paneles exclusivos del consultorio al cambiar de escena.
if (typeof document !== 'undefined') {
  for (const id of ['hh-progression-root','hh-medical-extension']) {
    const node = document.getElementById(id);
    if (node) node.remove();
  }
}

};
gdjs.w_95creditosCode.userFunc0xa43918 = function GDJSInlineCode(runtimeScene) {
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
  const original={x:-39.0,y:-20.0,w:1372.0,h:771.0};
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
gdjs.w_95creditosCode.userFunc0xa0b0e8 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Edita el texto de cada página directamente en su objeto en la escena Créditos.
(function(){
  const scene=runtimeScene,game=scene.getGame();
  const input=gdjs.evtTools.input;
  const get=name=>scene.getObjects(name)[0];
  const pages=['lb_sobre_el_juego','lb_datos_academicos','lb_creditos','lb_agradecimientos'];
  const durations=[10,16,12];
  const prev=get('lb_creditos_anterior'),next=get('lb_creditos_siguiente'),count=get('lb_creditos_pagina');
  let book=scene._medQuestCredits;
  if(!book){
    book=scene._medQuestCredits={pages,index:0,elapsed:0,manual:false,leftHeld:false,rightHeld:false};
    for(const name of pages)get(name)?.setX(574);
    book.go=step=>{
      const index=Math.max(0,Math.min(pages.length-1,book.index+step));
      if(index===book.index)return;
      book.index=index;book.elapsed=0;book.manual=true;
    };
  }
  book.elapsed+=gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(scene);
  if(!book.manual&&book.index<durations.length&&book.elapsed>=durations[book.index]){
    book.index++;book.elapsed=0;
  }
  const left=input.isKeyPressed(scene,'Left'),right=input.isKeyPressed(scene,'Right');
  if(left&&!book.leftHeld)book.go(-1);
  if(right&&!book.rightHeld)book.go(1);
  book.leftHeld=left;book.rightHeld=right;
  if(input.hasAnyTouchOrMouseStarted(scene)){
    const x=input.getCursorX(scene,'',0),y=input.getCursorY(scene,'',0);
    const hit=o=>o&&x>=o.getX()&&x<=o.getX()+o.getWidth()&&y>=o.getY()&&y<=o.getY()+o.getHeight();
    if(hit(prev))book.go(-1);
    if(hit(next))book.go(1);
  }
  const animate=game._medAudio?.animations!==false;
  const opacity=animate?Math.round(255*Math.min(1,book.elapsed/.34)):255;
  for(const [index,name] of pages.entries()){
    const object=get(name);
    if(!object)continue;
    object.hide(index!==book.index);
    if(index===book.index)object.setOpacity(opacity);
  }
  prev?.hide(book.index===0);
  next?.hide(book.index===pages.length-1);
  count?.setString((book.index+1)+' / '+pages.length);
})();
};
gdjs.w_95creditosCode.eventsList0 = function(runtimeScene) {

{


gdjs.w_95creditosCode.userFunc0xaff8d0(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0x1714fc0(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xdbeca8(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xf705f0(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xf3d3f0(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0x15939d0(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xf709d0(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xa1cf40(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0x1714c50(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xa1d238(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xfb2320(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xf0d668(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xd41510(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_atras"), gdjs.w_95creditosCode.GDbtn_9595atrasObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.w_95creditosCode.mapOfGDgdjs_9546w_959595creditosCode_9546GDbtn_95959595atrasObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_menu", false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "w_menu", false);
}
}

}


{


gdjs.w_95creditosCode.userFunc0xe41ea0(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xe41f18(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xa43918(runtimeScene);

}


{


gdjs.w_95creditosCode.userFunc0xa0b0e8(runtimeScene);

}


};

gdjs.w_95creditosCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.w_95creditosCode.GDfondoObjects1.length = 0;
gdjs.w_95creditosCode.GDfondoObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditosObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditosObjects2.length = 0;
gdjs.w_95creditosCode.GDNewSpriteObjects1.length = 0;
gdjs.w_95creditosCode.GDNewSpriteObjects2.length = 0;
gdjs.w_95creditosCode.GDbtn_9595atrasObjects1.length = 0;
gdjs.w_95creditosCode.GDbtn_9595atrasObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595titulo_9595creditosObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595titulo_9595creditosObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595sobre_9595el_9595juegoObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595sobre_9595el_9595juegoObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595datos_9595academicosObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595datos_9595academicosObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595anteriorObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595anteriorObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595siguienteObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595siguienteObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595paginaObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595paginaObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595agradecimientosObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595agradecimientosObjects2.length = 0;

gdjs.w_95creditosCode.eventsList0(runtimeScene);
gdjs.w_95creditosCode.GDfondoObjects1.length = 0;
gdjs.w_95creditosCode.GDfondoObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditosObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditosObjects2.length = 0;
gdjs.w_95creditosCode.GDNewSpriteObjects1.length = 0;
gdjs.w_95creditosCode.GDNewSpriteObjects2.length = 0;
gdjs.w_95creditosCode.GDbtn_9595atrasObjects1.length = 0;
gdjs.w_95creditosCode.GDbtn_9595atrasObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595titulo_9595creditosObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595titulo_9595creditosObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595sobre_9595el_9595juegoObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595sobre_9595el_9595juegoObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595datos_9595academicosObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595datos_9595academicosObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595anteriorObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595anteriorObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595siguienteObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595siguienteObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595paginaObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595creditos_9595paginaObjects2.length = 0;
gdjs.w_95creditosCode.GDlb_9595agradecimientosObjects1.length = 0;
gdjs.w_95creditosCode.GDlb_9595agradecimientosObjects2.length = 0;


return;

}

gdjs['w_95creditosCode'] = gdjs.w_95creditosCode;
