import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-interview-form-reg',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './interview-form-reg.component.html', // Keep your HTML name
  styleUrls: ['./interview-form-reg.component.scss']
})
export class InterviewFormRegComponent implements OnInit {

  applicant: any = this.getEmptyApplicant();
  applicantsList: any[] = [];
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchApplicants();
  }

  calculateAge(): void {
    if (this.applicant.appDob) {
      const birthDate = new Date(this.applicant.appDob);
      const today = new Date();
      if (birthDate > today) {
        alert('Date of Birth cannot be in the future!');
        this.applicant.appDob = '';
        this.applicant.appAge = '';
        return;
      }
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      this.applicant.appAge = age;
    }
  }

  checkCurrentEmployer(): void {
    if (!this.applicant.appCurrentEmployer?.trim()) {
      this.applicant.appNp = '';
    }
  }

  private buildPayload(): any {
    return {
      appno: this.applicant.appNo,
      appdate: this.applicant.appDate,
      appname: this.applicant.appName,
      appposition: this.applicant.appPosition,
      appdob: this.applicant.appDob,
      appage: this.applicant.appAge,
      appgender: this.applicant.appGender,
      appmobile: this.applicant.appMobile,
      appemail: this.applicant.appEmail,
      appreason: this.applicant.appReason,
      appnoyears: this.applicant.appNoYears,
      appcurrentemployer: this.applicant.appCurrentEmployer,
      appnp: this.applicant.appNp
    };
  }

  // ✅ Validate email and phone
  private isValidForm(): boolean {
    const phoneRegex = /^[0-9]{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!this.applicant.appNo || !this.applicant.appName) {
      alert('Application No and Name are required.');
      return false;
    }
    if (!phoneRegex.test(this.applicant.appMobile)) {
      alert('Please enter a valid 10-digit phone number.');
      return false;
    }
    if (!emailRegex.test(this.applicant.appEmail)) {
      alert('Please enter a valid email address.');
      return false;
    }
    return true;
  }

  saveApplicant(): void {
    if (!this.isValidForm()) return;

    const payload = this.buildPayload();
    this.http.post(`${this.apiUrl}/save`, payload).subscribe({
      next: () => {
        alert('Applicant saved successfully!');
        this.fetchApplicants();
        this.resetForm();
      },
      error: err => alert('Error saving applicant: ' + err.message)
    });
  }

  fetchApplicants(): void {
    this.http.get<any[]>(`${this.apiUrl}/fetch`).subscribe({
      next: data => {
        this.applicantsList = data.map(a => ({
          appid: a.APP_ID,
          appNo: a.APP_NO,
          appName: a.APP_NAME,
          appPosition: a.APP_POSITION,
          appDob: a.APP_DOB?.substring(0, 10),
          appAge: a.APP_AGE,
          appGender: a.APP_GENDER,
          appMobile: a.APP_MOBILE,
          appEmail: a.APP_EMAIL,
          appReason: a.APP_REASON,
          appNoYears: a.APP_NOYEARS,
          appCurrentEmployer: a.APP_CURRENTEMPLOYER,
          appNp: a.APP_NP
        }));
      },
      error: err => alert('Error fetching applicants: ' + err.message)
    });
  }

  deleteApplicant(appId: number): void {
    if (!confirm('Are you sure you want to delete this applicant?')) return;

    this.http.delete(`${this.apiUrl}/delete/${appId}`).subscribe({
      next: () => this.fetchApplicants(),
      error: err => alert('Error deleting applicant: ' + err.message)
    });
  }

  resetForm(): void {
    this.applicant = this.getEmptyApplicant();
  }

  private getEmptyApplicant(): any {
    return {
      appNo: '',
      appDate: new Date().toISOString().substring(0, 10),
      appName: '',
      appPosition: '',
      appDob: '',
      appAge: '',
      appGender: '',
      appMobile: '',
      appEmail: '',
      appReason: '',
      appNoYears: '',
      appCurrentEmployer: '',
      appNp: ''
    };
  }
}
