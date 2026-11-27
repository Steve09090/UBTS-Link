import { ROLES } from '../domain/constants.js';
import { DEMO_ACCOUNTS } from '../domain/demo-accounts.js';

const SESSION_KEY='ubts-link-demo-session';

export class AuthService {
  constructor(repository) {
    this.repository=repository;
    this.session=this.restore();
  }

  restore() {
    try {
      const saved=JSON.parse(localStorage.getItem(SESSION_KEY));
      const account=DEMO_ACCOUNTS.find(item=>item.staffId===saved?.staffId);
      const staff=this.repository.state.staff.find(item=>item.id===saved?.staffId);
      const facility=this.repository.state.facilities.find(item=>item.id===staff?.facilityId);
      if (saved?.authenticated===true&&account&&staff&&staff.username===account.username&&facility?.verified&&staff.verified&&ROLES[staff.role]&&staff.role===saved.role) {
        return this.saveSession(staff);
      }
    } catch {}
    localStorage.removeItem(SESSION_KEY);
    return null;
  }

  signIn(username,password) {
    const normalizedUsername=String(username||'').trim().toLowerCase();
    const account=DEMO_ACCOUNTS.find(item=>item.username.toLowerCase()===normalizedUsername&&item.password===password);
    if (!account) throw new Error('Invalid username or password.');
    const staff=this.repository.state.staff.find(item=>item.id===account.staffId&&item.username===account.username);
    if (!staff) throw new Error('Demo account is not configured.');
    return this.saveSession(staff);
  }

  saveSession(staff) {
    const facility=this.repository.state.facilities.find(item=>item.id===staff.facilityId);
    if (!ROLES[staff.role]||!staff.verified||!facility?.verified) throw new Error('This account or facility has not been verified.');
    this.session={staffId:staff.id,facilityId:staff.facilityId,role:staff.role,authenticated:true};
    localStorage.setItem(SESSION_KEY,JSON.stringify(this.session));
    return this.session;
  }

  refreshSession() {
    if (!this.session) return null;
    const staff=this.repository.state.staff.find(item=>item.id===this.session.staffId);
    if (!staff||!DEMO_ACCOUNTS.some(account=>account.staffId===staff.id)) {
      this.signOut();
      return null;
    }
    return this.saveSession(staff);
  }

  signOut() {
    this.session=null;
    localStorage.removeItem(SESSION_KEY);
  }

  current() { return this.session; }

  require(...roles) {
    if (!this.session) throw new Error('Sign in to continue.');
    const staff=this.repository.state.staff.find(item=>item.id===this.session.staffId);
    const facility=this.repository.state.facilities.find(item=>item.id===this.session.facilityId);
    if (!staff?.verified || !facility?.verified) throw new Error('This account or facility has not been verified.');
    if (!roles.includes(this.session.role)) throw new Error('Your role is not authorized for this action.');
    return {staff,facility};
  }

  verifyFacility(facilityId,verified) {
    this.require('system_admin');
    const facility=this.repository.state.facilities.find(item=>item.id===facilityId);
    if (!facility) throw new Error('Facility not found.');
    facility.verified=verified;
    for (const staff of this.repository.state.staff.filter(item=>item.facilityId===facilityId)) staff.verified=verified;
    this.repository.save('facility.verification.changed');
  }

  verifyStaff(staffId,verified) {
    this.require('system_admin');
    const staff=this.repository.state.staff.find(item=>item.id===staffId);
    if (!staff) throw new Error('Staff account not found.');
    staff.verified=verified;
    this.repository.save('staff.verification.changed');
  }

  label() { return ROLES[this.session.role]; }
}