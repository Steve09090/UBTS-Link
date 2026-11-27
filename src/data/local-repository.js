import { STORAGE_KEY } from '../domain/constants.js';
import { createSeedState } from './seed.js';

export class LocalRepository {
  constructor() {
    this.channel = 'BroadcastChannel' in globalThis ? new BroadcastChannel('ubts-link-sync') : null;
    this.state = this.load();
    this.channel?.addEventListener('message', event => this.notify(event.data));
    window.addEventListener('storage', event => {
      if (event.key === STORAGE_KEY && event.newValue) this.notify({type:'inventory.sync',source:'another-tab'});
    });
  }

  load() {
    let saved;
    try {
      saved=JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {}
    if (saved && Array.isArray(saved.facilities) && Array.isArray(saved.units)) {
      saved.receivedContainers ||= [];
      let changed=false;
      const formerKampalaFacility=saved.facilities.find(item=>item.id==='FAC-001');
      if (formerKampalaFacility?.name==='Kampala Regional Hospital') {
        formerKampalaFacility.name='Mulago Referral Hospital';
        changed=true;
      }
      if (Array.isArray(saved.staff)) {
        const demoProfiles=[
          {id:'STF-001',facilityId:'FAC-002',name:'Andrew Ogwal',username:'andrew@mukono.ug'},
          {id:'STF-002',facilityId:'FAC-002',name:'Steve Ogwal',username:'steve@mukono.ug'},
          {id:'STF-003',facilityId:'FAC-003',name:'Joy A',username:'joy@ubts.ug'},
          {id:'STF-004',facilityId:'FAC-003',name:'Fortunate',username:'fortunate@admin.ug'}
        ];
        for (const profile of demoProfiles) {
          const staff=saved.staff.find(item=>item.id===profile.id);
          if (!staff) continue;
          for (const [key,value] of Object.entries(profile)) {
            if (staff[key]!==value) {
              staff[key]=value;
              changed=true;
            }
          }
        }
      }
      for (const request of saved.requisitions||[]) {
        if (request.staffId==='STF-002'&&request.facilityId!=='FAC-002') {
          request.facilityId='FAC-002';
          changed=true;
        }
      }
      if (changed) localStorage.setItem(STORAGE_KEY,JSON.stringify(saved));
      return saved;
    }
    const seeded=createSeedState();
    localStorage.setItem(STORAGE_KEY,JSON.stringify(seeded));
    return seeded;
  }

  save(eventType='inventory.updated') {
    localStorage.setItem(STORAGE_KEY,JSON.stringify(this.state));
    const event={type:eventType,at:new Date().toISOString()};
    window.dispatchEvent(new CustomEvent('ubts:sync',{detail:event}));
    this.channel?.postMessage(event);
  }

  reload() {
    try {
      const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.units)) {
        saved.receivedContainers ||= [];
        this.state=saved;
      }
    } catch {}
    return this.state;
  }

  subscribe(callback) {
    const handler=event=>callback(event.detail || event.data);
    window.addEventListener('ubts:sync',handler);
    const channelHandler=event=>callback(event.data);
    this.channel?.addEventListener('message',channelHandler);
    return () => {
      window.removeEventListener('ubts:sync',handler);
      this.channel?.removeEventListener('message',channelHandler);
    };
  }

  notify(event) {
    if (event?.source==='another-tab') this.reload();
    window.dispatchEvent(new CustomEvent('ubts:sync',{detail:event}));
  }
}