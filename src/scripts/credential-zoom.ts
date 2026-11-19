/** Native zoom/pan for the existing certificate dialog; no body entry effects. */
export function createCredentialZoom(article: HTMLElement, viewport: HTMLElement, image: HTMLImageElement) {
  const abort = new AbortController();
  const toolbar = document.createElement('div');
  toolbar.className = 'credential-zoom__toolbar';
  toolbar.setAttribute('role', 'group');
  toolbar.dataset.ariaId = 'Perbesar gambar sertifikat';
  toolbar.dataset.ariaEn = 'Certificate image zoom';
  const locale = () => document.documentElement.dataset.locale === 'en' ? 'en' : 'id';
  toolbar.setAttribute('aria-label', locale() === 'en' ? toolbar.dataset.ariaEn : toolbar.dataset.ariaId);
  const makeButton = (name: string, id: string, en: string) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button--quiet';
    button.dataset.credentialZoom = name;
    button.dataset.copyId = id;
    button.dataset.copyEn = en;
    button.textContent = locale() === 'en' ? en : id;
    return button;
  };
  const out = makeButton('out', 'Perkecil', 'Zoom out');
  const zoomIn = makeButton('in', 'Perbesar', 'Zoom in');
  const resetButton = makeButton('reset', 'Pas layar', 'Fit image');
  const status = document.createElement('output');
  status.className = 'credential-zoom__status';
  status.dataset.credentialZoomStatus = '';
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  toolbar.append(out, status, zoomIn, resetButton);
  const instructions = document.createElement('p');
  instructions.id = 'credential-zoom-instructions';
  instructions.className = 'credential-zoom__instructions';
  instructions.dataset.copyId = 'Perbesar untuk membaca. Geser gambar atau gunakan tombol panah saat gambar diperbesar.';
  instructions.dataset.copyEn = 'Zoom in to read. Drag the image or use arrow keys when enlarged.';
  instructions.textContent = locale() === 'en' ? instructions.dataset.copyEn : instructions.dataset.copyId;
  const stage = document.createElement('div');
  stage.className = 'credential-zoom__stage';
  stage.append(image);
  viewport.append(stage);
  viewport.classList.add('credential-zoom');
  viewport.dataset.credentialZoomViewport = '';
  viewport.tabIndex = 0;
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-describedby', instructions.id);
  viewport.dataset.ariaId = 'Gambar sertifikat yang dapat diperbesar';
  viewport.dataset.ariaEn = 'Zoomable certificate image';
  viewport.setAttribute('aria-label', locale() === 'en' ? viewport.dataset.ariaEn : viewport.dataset.ariaId);
  image.draggable = false;
  let zoom = 1;
  let fitWidth = 0;
  let fitHeight = 0;
  let drag: { id: number; x: number; y: number; left: number; top: number } | undefined;
  const endDrag = () => {
    const old = drag;
    drag = undefined;
    viewport.classList.remove('is-panning');
    if (old && viewport.hasPointerCapture(old.id)) viewport.releasePointerCapture(old.id);
  };
  const render = (anchor = { x: .5, y: .5 }) => {
    const width = fitWidth * zoom;
    const height = fitHeight * zoom;
    stage.style.width = `${width}px`;
    stage.style.height = `${height}px`;
    image.style.width = `${width}px`;
    image.style.height = `${height}px`;
    viewport.dataset.zoom = String(zoom);
    status.value = `${Math.round(zoom * 100)}%`;
    const active = document.activeElement;
    out.disabled = zoom === 1;
    zoomIn.disabled = zoom === 4;
    resetButton.disabled = zoom === 1;
    if (active === zoomIn && zoomIn.disabled) out.focus({ preventScroll: true });
    if ((active === out || active === resetButton) && zoom === 1) zoomIn.focus({ preventScroll: true });
    viewport.scrollTo({
      left: anchor.x * width - viewport.clientWidth / 2,
      top: anchor.y * height - viewport.clientHeight / 2,
      behavior: 'instant',
    });
  };
  const center = () => ({
    x: Math.max(0, stage.scrollWidth - viewport.clientWidth) > 0
      ? (viewport.scrollLeft + viewport.clientWidth / 2) / stage.scrollWidth : .5,
    y: Math.max(0, stage.scrollHeight - viewport.clientHeight) > 0
      ? (viewport.scrollTop + viewport.clientHeight / 2) / stage.scrollHeight : .5,
  });
  const measure = () => {
    const width = Number(image.getAttribute('width'));
    const height = Number(image.getAttribute('height'));
    const availableWidth = viewport.clientWidth;
    const availableHeight = viewport.clientHeight;
    if (!width || !height || !availableWidth || !availableHeight) return;
    const anchor = center();
    const ratio = Math.min((availableWidth - 16) / width, (availableHeight - 16) / height, 1);
    fitWidth = width * ratio;
    fitHeight = height * ratio;
    render(anchor);
  };
  const setZoom = (next: number) => {
    endDrag();
    const anchor = center();
    zoom = Math.max(1, Math.min(4, next));
    render(anchor);
  };
  const reset = () => { setZoom(1); measure(); };
  const options = { signal: abort.signal };
  out.addEventListener('click', () => setZoom(zoom - .5), options);
  zoomIn.addEventListener('click', () => setZoom(zoom + .5), options);
  resetButton.addEventListener('click', reset, options);
  viewport.addEventListener('pointerdown', event => {
    if (zoom <= 1 || !event.isPrimary || event.button !== 0 || !stage.contains(event.target as Node)) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('is-panning');
    viewport.focus({ preventScroll: true });
    event.preventDefault();
  }, options);
  viewport.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    viewport.scrollLeft = drag.left - event.clientX + drag.x;
    viewport.scrollTop = drag.top - event.clientY + drag.y;
    event.preventDefault();
  }, options);
  const onPointerEnd = (event: PointerEvent) => {
    if (event.pointerId === drag?.id && (event.type !== 'lostpointercapture' || event.target === viewport)) endDrag();
  };
  viewport.addEventListener('pointerup', onPointerEnd, options);
  viewport.addEventListener('pointercancel', onPointerEnd, options);
  viewport.addEventListener('lostpointercapture', onPointerEnd, options);
  window.addEventListener('blur', endDrag, options);
  viewport.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (['+', '=', '-', '0'].includes(event.key)) {
      event.preventDefault();
      setZoom(event.key === '0' ? 1 : zoom + (event.key === '-' ? -.5 : .5));
      return;
    }
    if (zoom <= 1 || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home' || event.key === 'End') {
      viewport.scrollTo({ left: event.key === 'Home' ? 0 : viewport.scrollWidth, top: event.key === 'Home' ? 0 : viewport.scrollHeight, behavior: 'instant' });
      return;
    }
    viewport.scrollBy({
      left: event.key === 'ArrowRight' ? 80 : event.key === 'ArrowLeft' ? -80 : 0,
      top: event.key === 'ArrowDown' ? 80 : event.key === 'ArrowUp' ? -80 : 0,
      behavior: 'instant',
    });
  }, options);
  image.addEventListener('load', measure, options);
  const observer = new ResizeObserver(measure);
  observer.observe(viewport);
  const dispose = () => {
    endDrag();
    abort.abort();
    observer.disconnect();
  };
  article.dataset.credentialZoom = '';
  article.addEventListener('credential:zoom-dispose', dispose, { once: true });
  return { toolbar, instructions, reset };
}
