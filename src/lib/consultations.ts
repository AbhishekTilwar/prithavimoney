import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, serverTimestamp, updateDoc, type DocumentData, type QueryConstraint, type Timestamp } from 'firebase/firestore'
import { db } from '../config/firebase'

export const CONSULTATIONS_COLLECTION = 'consultations' as const
export type ConsultationStatus = 'New' | 'Contacted' | 'Follow-up Required' | 'Converted' | 'Closed'
export type ConsultationServiceAnswers = Record<string, Record<string, string | string[]>>
export interface ConsultationInput {
	name: string
	mobile: string
	serviceEnquiry: string
	investmentDuration: string
	understandsRisk: boolean
	riskAppetite: string | null
	previousMutualFundExperience: boolean
	investmentTypes: string[]
	investmentAmount: number
	investmentAmountLabel: string
	otherProducts: string[]
	licMonthlyPremium: number
	financialConcern: string
	status: ConsultationStatus
	adminNotes: string
	email?: string
	referralSource?: string
	selectedServices?: string[]
	selectedServiceIds?: string[]
	serviceAnswers?: ConsultationServiceAnswers
	packageInterest?: string
	additionalComments?: string
	contactConsent?: boolean
}
export interface ConsultationRecord extends ConsultationInput { id: string; createdAt?: Timestamp; updatedAt?: Timestamp }
const ref = collection(db, CONSULTATIONS_COLLECTION)
const toRecord = (id: string, data: DocumentData): ConsultationRecord => ({ id, name: String(data.name ?? ''), mobile: String(data.mobile ?? ''), serviceEnquiry: String(data.serviceEnquiry ?? ''), investmentDuration: String(data.investmentDuration ?? ''), understandsRisk: Boolean(data.understandsRisk), riskAppetite: data.riskAppetite ?? null, previousMutualFundExperience: Boolean(data.previousMutualFundExperience), investmentTypes: Array.isArray(data.investmentTypes) ? data.investmentTypes : [], investmentAmount: Number(data.investmentAmount ?? 0), investmentAmountLabel: String(data.investmentAmountLabel ?? ''), otherProducts: Array.isArray(data.otherProducts) ? data.otherProducts : [], licMonthlyPremium: Number(data.licMonthlyPremium ?? 0), financialConcern: String(data.financialConcern ?? ''), email: String(data.email ?? ''), referralSource: String(data.referralSource ?? ''), selectedServices: Array.isArray(data.selectedServices) ? data.selectedServices : String(data.serviceEnquiry ?? '').split(', ').filter(Boolean), selectedServiceIds: Array.isArray(data.selectedServiceIds) ? data.selectedServiceIds : [], serviceAnswers: data.serviceAnswers && typeof data.serviceAnswers === 'object' ? data.serviceAnswers as ConsultationServiceAnswers : {}, packageInterest: String(data.packageInterest ?? ''), additionalComments: String(data.additionalComments ?? data.financialConcern ?? ''), contactConsent: Boolean(data.contactConsent), status: data.status as ConsultationStatus, adminNotes: String(data.adminNotes ?? ''), ...(data.createdAt && { createdAt: data.createdAt as Timestamp }), ...(data.updatedAt && { updatedAt: data.updatedAt as Timestamp }) })
export async function addConsultation(input: ConsultationInput) { const result = await addDoc(ref, { ...input, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }); return result.id }
export async function listConsultations(...constraints: QueryConstraint[]) { const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc'), ...constraints)); return snapshot.docs.map((item) => toRecord(item.id, item.data())) }
export async function getConsultation(id: string) { const snapshot = await getDoc(doc(db, CONSULTATIONS_COLLECTION, id)); return snapshot.exists() ? toRecord(snapshot.id, snapshot.data()) : null }
export async function updateConsultation(id: string, changes: Partial<Pick<ConsultationInput, 'status' | 'adminNotes'>>) { await updateDoc(doc(db, CONSULTATIONS_COLLECTION, id), { ...changes, updatedAt: serverTimestamp() }) }
export async function deleteConsultation(id: string) { await deleteDoc(doc(db, CONSULTATIONS_COLLECTION, id)) }
