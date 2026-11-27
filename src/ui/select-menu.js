// From Uiverse.io by Galahhad - https://uiverse.io/Galahhad/old-falcon-43
// MIT License, Copyright (c) https://mockapi.io/
let nextMenuId = 0;
let openWrapper = null;

function syncSelectMenu(select) {
  const wrapper = select.closest('.select-menu');
  if (!wrapper) return;

  const trigger = wrapper.querySelector('.select-menu-trigger');
  const selectedOption = select.options[select.selectedIndex];
  trigger.querySelector('.select-menu-value').textContent = selectedOption?.textContent.trim() || 'Select an option';

  wrapper.querySelectorAll('[role="option"]').forEach(optionButton => {
    const selected = Number(optionButton.dataset.optionIndex) === select.selectedIndex;
    optionButton.setAttribute('aria-selected', String(selected));
    optionButton.classList.toggle('is-selected', selected);
  });
}

function closeSelectMenu(wrapper = openWrapper) {
  if (!wrapper) return;

  const popup = wrapper.querySelector('.select-menu-popup');
  const trigger = wrapper.querySelector('.select-menu-trigger');
  if (popup.dataset.menuOpen === 'true' && popup.isConnected && typeof popup.hidePopover === 'function') {
    popup.hidePopover();
  }
  popup.dataset.menuOpen = 'false';
  wrapper.classList.remove('is-open', 'opens-up');
  trigger.setAttribute('aria-expanded', 'false');
  if (openWrapper === wrapper) openWrapper = null;
}

function placePopup(wrapper) {
  const trigger = wrapper.querySelector('.select-menu-trigger');
  const popup = wrapper.querySelector('.select-menu-popup');
  const rect = trigger.getBoundingClientRect();
  const estimatedHeight = Math.min(320, Math.max(96, popup.querySelectorAll('[role="option"]').length * 36 + 12));
  const availableBelow = window.innerHeight - rect.bottom - 8;
  const availableAbove = rect.top - 8;
  const opensUp = availableBelow < estimatedHeight && availableAbove > availableBelow;
  const availableSpace = opensUp ? availableAbove : availableBelow;
  const maxHeight = Math.max(96, Math.min(320, availableSpace - 8));
  const popupHeight = Math.min(estimatedHeight, maxHeight);
  const width = Math.min(rect.width, window.innerWidth - 16);
  const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));
  const top = opensUp
    ? Math.max(8, rect.top - popupHeight - 6)
    : Math.min(window.innerHeight - popupHeight - 8, rect.bottom + 6);

  wrapper.classList.toggle('opens-up', opensUp);
  popup.style.left = `${left}px`;
  popup.style.top = `${top}px`;
  popup.style.width = `${width}px`;
  popup.style.maxHeight = `${maxHeight}px`;
}

function focusSelectedOption(wrapper, direction = 1) {
  const options = [...wrapper.querySelectorAll('[role="option"]:not(:disabled)')];
  const selected = options.find(option => option.getAttribute('aria-selected') === 'true');
  (selected || options[direction < 0 ? options.length - 1 : 0])?.focus();
}

function openSelectMenu(wrapper, direction = 1) {
  if (openWrapper && openWrapper !== wrapper) closeSelectMenu(openWrapper);

  const popup = wrapper.querySelector('.select-menu-popup');
  const trigger = wrapper.querySelector('.select-menu-trigger');
  placePopup(wrapper);
  if (typeof popup.showPopover === 'function' && popup.dataset.menuOpen !== 'true') {
    popup.showPopover();
  }
  popup.dataset.menuOpen = 'true';
  wrapper.classList.add('is-open');
  trigger.setAttribute('aria-expanded', 'true');
  openWrapper = wrapper;
  focusSelectedOption(wrapper, direction);
}

function createOptionButton(option, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'select-menu-option';
  button.setAttribute('role', 'option');
  button.setAttribute('aria-selected', 'false');
  button.dataset.optionIndex = String(index);
  button.disabled = option.disabled;
  button.textContent = option.textContent.trim();
  return button;
}

function enhanceSelect(root, select) {
  const id = ++nextMenuId;
  const wrapper = document.createElement('div');
  wrapper.className = 'select-menu';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.id = `select-menu-trigger-${id}`;
  trigger.className = `select-menu-trigger ${[...select.classList].join(' ')}`.trim();
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');

  const associatedLabel = select.id
    ? [...root.querySelectorAll('label')].find(label => label.htmlFor === select.id)
    : null;
  const fieldLabel = select.closest('.field')?.querySelector('label');
  const queueLabel = select.closest('.queue-filter')?.querySelector('span');
  const label = associatedLabel || fieldLabel || queueLabel;
  const accessibleName = select.getAttribute('aria-label') || label?.textContent.trim() || 'Select an option';
  if (select.getAttribute('aria-label')) {
    trigger.setAttribute('aria-label', accessibleName);
  } else if (label) {
    if (!label.id || label.id.startsWith('select-menu-label-')) {
      label.id = `select-menu-label-${id}`;
    }
    trigger.setAttribute('aria-labelledby', label.id);
    if (label instanceof HTMLLabelElement) label.htmlFor = trigger.id;
  } else {
    trigger.setAttribute('aria-label', accessibleName);
  }
  if (select.required) trigger.setAttribute('aria-required', 'true');
  if (select.disabled) trigger.disabled = true;

  const value = document.createElement('span');
  value.className = 'select-menu-value';
  trigger.append(value);
  const indicator = document.createElement('span');
  indicator.className = 'select-menu-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  trigger.append(indicator);

  const popup = document.createElement('div');
  popup.id = `select-menu-popup-${id}`;
  popup.className = 'select-menu-popup';
  popup.setAttribute('popover', 'manual');
  popup.setAttribute('role', 'listbox');
  popup.setAttribute('aria-label', accessibleName);
  trigger.setAttribute('aria-controls', popup.id);
  for (const [index, option] of [...select.options].entries()) {
    popup.append(createOptionButton(option, index));
  }

  select.dataset.selectMenuEnhanced = 'true';
  select.hidden = true;
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  select.before(wrapper);
  wrapper.append(select, trigger, popup);
  syncSelectMenu(select);

  select.addEventListener('change', () => syncSelectMenu(select));
  trigger.addEventListener('click', () => {
    if (wrapper.classList.contains('is-open')) {
      closeSelectMenu(wrapper);
    } else {
      openSelectMenu(wrapper);
    }
  });
  trigger.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openSelectMenu(wrapper, event.key === 'ArrowUp' ? -1 : 1);
    } else if (event.key === 'Escape') {
      closeSelectMenu(wrapper);
    }
  });
  popup.addEventListener('click', event => {
    const optionButton = event.target.closest('[role="option"]');
    if (!optionButton || optionButton.disabled) return;

    const selectedIndex = Number(optionButton.dataset.optionIndex);
    const changed = select.selectedIndex !== selectedIndex;
    closeSelectMenu(wrapper);
    if (changed) {
      select.selectedIndex = selectedIndex;
      syncSelectMenu(select);
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    trigger.focus();
  });
  popup.addEventListener('keydown', event => {
    const options = [...popup.querySelectorAll('[role="option"]:not(:disabled)')];
    const currentIndex = options.indexOf(event.target);
    let nextIndex;
    if (event.key === 'ArrowDown') nextIndex = Math.min(currentIndex + 1, options.length - 1);
    else if (event.key === 'ArrowUp') nextIndex = Math.max(currentIndex - 1, 0);
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = options.length - 1;
    else if (event.key === 'Escape') {
      event.preventDefault();
      closeSelectMenu(wrapper);
      trigger.focus();
      return;
    } else {
      return;
    }
    event.preventDefault();
    options[nextIndex]?.focus();
  });
  wrapper.addEventListener('focusout', event => {
    if (!wrapper.contains(event.relatedTarget)) closeSelectMenu(wrapper);
  });
}

export function enhanceSelectMenus(root) {
  if (openWrapper && !openWrapper.isConnected) closeSelectMenu(openWrapper);
  root.querySelectorAll('select:not([data-select-menu-enhanced])').forEach(select => enhanceSelect(root, select));
}

document.addEventListener('pointerdown', event => {
  if (openWrapper && !openWrapper.contains(event.target)) closeSelectMenu(openWrapper);
});

window.addEventListener('resize', () => closeSelectMenu());
