import { City, Hub, Technician, Vehicle } from '../types';

export const cities: City[] = [
  { city_id: 1, state_id: 1, city_name: "Delhi", city_code: "NCR" },
  { city_id: 2, state_id: 2, city_name: "Gurugram", city_code: "NCR" },
  { city_id: 4, state_id: 2, city_name: "Faridabad", city_code: "FBD" },
  { city_id: 6, state_id: 4, city_name: "Hyderabad", city_code: "HYD" },
  { city_id: 7, state_id: 6, city_name: "Bokaro", city_code: "BKR" },
  { city_id: 8, state_id: 7, city_name: "Ghaziabad", city_code: "NCR" },
  { city_id: 10, state_id: 5, city_name: "Mumbai", city_code: "MUM" },
  { city_id: 11, state_id: 7, city_name: "Noida", city_code: "NCR" },
  { city_id: 12, state_id: 8, city_name: "Kolkata", city_code: "KOL" },
  { city_id: 13, state_id: 9, city_name: "Bengaluru", city_code: "BLR" },
  { city_id: 14, state_id: 10, city_name: "Chandigarh", city_code: "CHD" },
  { city_id: 15, state_id: 5, city_name: "Nagpur", city_code: "NGP" },
  { city_id: 16, state_id: 11, city_name: "Vijayawada", city_code: "VJY" },
  { city_id: 17, state_id: 12, city_name: "Tezpur", city_code: "TZP" },
  { city_id: 18, state_id: 13, city_name: "Amritsar", city_code: "ASR" },
  { city_id: 19, state_id: 15, city_name: "Patna", city_code: "PNB" },
  { city_id: 20, state_id: 7, city_name: "Kanpur", city_code: "CNB" },
  { city_id: 21, state_id: 5, city_name: "Pune", city_code: "PUN" },
  { city_id: 22, state_id: 7, city_name: "Mathura", city_code: "MTJ" },
  { city_id: 23, state_id: 14, city_name: "Ahmedabad", city_code: "ADI" },
  { city_id: 24, state_id: 7, city_name: "Greater Noida", city_code: "GRN" },
  { city_id: 25, state_id: 16, city_name: "Guwahati", city_code: "GUW" },
  { city_id: 26, state_id: 7, city_name: "Lucknow", city_code: "LKO" },
  { city_id: 28, state_id: 17, city_name: "Raipur", city_code: "RAI" }
];

export const hubs: Hub[] = [
  { hub_id: 1, hub_name: "Mehrauli", location: "NCR", address: "886/T-13, First Floor, Aulia Masjid, Ward No. 8", city_id: 1 },
  { hub_id: 2, hub_name: "Noida Sector 63", location: "NCR", address: "EVeez Service Hub Noida, Behlolpur Near Hanuman", city_id: 11 },
  { hub_id: 3, hub_name: "Gurgaon Sector 48", location: "NCR", address: "Adjacent Street to GD Goenka School Gate No.", city_id: 2 },
  { hub_id: 4, hub_name: "Gurgaon Sector 59", location: "NCR", address: "Plot Number - 44, Sector 59, Village - Berhampur", city_id: 2 },
  { hub_id: 5, hub_name: "Kolkata", location: "Kolkata", address: "13/1 Mehendra Roy Lane, Near Barsana Boutique", city_id: 12 },
  { hub_id: 6, hub_name: "Kukatpally", location: "Hyderabad", address: "5-5-81/12/8/2/P-33, Sri Sai Baba Colony, Kukatpally", city_id: 6 },
  { hub_id: 7, hub_name: "NRI Layout", location: "Bangalore", address: "63 Opp to Manomaya Residency, NRI Main Road", city_id: 13 },
  { hub_id: 8, hub_name: "HSR Layout", location: "Bangalore", address: "WJ3R+P97 EVEEZ electric scooter, 27th Cross", city_id: 13 },
  { hub_id: 9, hub_name: "Panchkula", location: "Chandigarh", address: "Plot number 182, Industrial Area Phase 1, Panchkula", city_id: 14 },
  { hub_id: 10, hub_name: "Nagpur", location: "Nagpur", address: "103, Bandugreh Layout, Deepak Nagar, Nari Village", city_id: 15 },
  { hub_id: 11, hub_name: "Chandigarh", location: "Chandigarh", address: "003, Rajpur Khurd near old airport light point, Chandigarh", city_id: 14 },
  { hub_id: 12, hub_name: "Chandigarh", location: "Chandigarh", address: "003, Rajpur Khurd near old airport light point, C", city_id: 14 },
  { hub_id: 13, hub_name: "Amritsar", location: "Amritsar", address: "3090, Gurbax Nagar Mehar Pura ASR Amritsar", city_id: 18 },
  { hub_id: 14, hub_name: "Patna", location: "Patna", address: "", city_id: 19 },
  { hub_id: 15, hub_name: "Kanpur", location: "Kanpur", address: "", city_id: 20 },
  { hub_id: 16, hub_name: "Pune", location: "Pune", address: "", city_id: 21 },
  { hub_id: 17, hub_name: "Mathura", location: "Mathura", address: "", city_id: 22 },
  { hub_id: 18, hub_name: "Ahmedabad", location: "Ahmedabad", address: "B-1, NEW YORK TOWER 'A' FORD MOTOR SERVICE", city_id: 23 },
  { hub_id: 19, hub_name: "Vijayawada", location: "Vijayawada", address: "13-10-243, Time hospital, Revenue Ward – 14", city_id: 16 },
  { hub_id: 20, hub_name: "Upal", location: "Hyderabad", address: "2-17-50/8, S B H COLONY, UPPAL", city_id: 6 },
  { hub_id: 21, hub_name: "Tezpur", location: "Tezpur", address: "By Lane 25, Ghrapara Chuburi, Bharati Bhawan", city_id: 17 },
  { hub_id: 22, hub_name: "Greater Noida", location: "NCR", address: "802, Roza Jalalpur, Greater Noida, UP - 203207", city_id: 24 },
  { hub_id: 23, hub_name: "Chhatarpur", location: "NCR", address: "", city_id: 1 },
  { hub_id: 24, hub_name: "Guwahati", location: "Guwahati", address: "", city_id: 25 },
  { hub_id: 25, hub_name: "Doddabommasandra", location: "Bangalore", address: "", city_id: 13 },
  { hub_id: 26, hub_name: "Jai Prakash Nagar", location: "Patna", address: "", city_id: 19 },
  { hub_id: 27, hub_name: "Lucknow Hub", location: "Lucknow", address: "", city_id: 26 },
  { hub_id: 28, hub_name: "Raipur Hub", location: "Raipur", address: "", city_id: 28 }
];

export const technicians: Technician[] = [
  { id: "T001", name: "Rajesh Kumar", hub_id: 1, attendance: 95, total_done: 45, running_repair_count: 3, hub_rfd_count: 12, rr_rfd_count: 2, monthly_count: 180 },
  { id: "T002", name: "Amit Singh", hub_id: 1, attendance: 88, total_done: 38, running_repair_count: 5, hub_rfd_count: 8, rr_rfd_count: 1, monthly_count: 165 },
  { id: "T003", name: "Vikram Patel", hub_id: 2, attendance: 92, total_done: 52, running_repair_count: 2, hub_rfd_count: 15, rr_rfd_count: 3, monthly_count: 195 },
  { id: "T004", name: "Suresh Reddy", hub_id: 6, attendance: 98, total_done: 48, running_repair_count: 1, hub_rfd_count: 18, rr_rfd_count: 0, monthly_count: 220 },
  { id: "T005", name: "Manoj Sharma", hub_id: 7, attendance: 85, total_done: 35, running_repair_count: 4, hub_rfd_count: 6, rr_rfd_count: 2, monthly_count: 150 },
  { id: "T006", name: "Deepak Gupta", hub_id: 3, attendance: 90, total_done: 41, running_repair_count: 3, hub_rfd_count: 10, rr_rfd_count: 1, monthly_count: 175 },
  { id: "T007", name: "Santosh Kumar", hub_id: 8, attendance: 94, total_done: 47, running_repair_count: 2, hub_rfd_count: 14, rr_rfd_count: 1, monthly_count: 188 },
  { id: "T008", name: "Pradeep Joshi", hub_id: 5, attendance: 87, total_done: 39, running_repair_count: 6, hub_rfd_count: 9, rr_rfd_count: 3, monthly_count: 162 }
];

export const vehicles: Vehicle[] = [
  { vehicle_id: "EV001", hub: "Mehrauli", date: "2025-01-06", status: "done", technician_id: "T001" },
  { vehicle_id: "EV002", hub: "Mehrauli", date: "2025-01-06", status: "in_progress", technician_id: "T001" },
  { vehicle_id: "EV003", hub: "Mehrauli", date: "2025-01-06", status: "todo", technician_id: "T002" },
  { vehicle_id: "EV004", hub: "Noida Sector 63", date: "2025-01-06", status: "done", technician_id: "T003" },
  { vehicle_id: "EV005", hub: "Noida Sector 63", date: "2025-01-06", status: "done", technician_id: "T003" },
  { vehicle_id: "EV006", hub: "Gurgaon Sector 48", date: "2025-01-06", status: "in_progress", technician_id: "T006" },
  { vehicle_id: "EV007", hub: "Kukatpally", date: "2025-01-06", status: "done", technician_id: "T004" },
  { vehicle_id: "EV008", hub: "NRI Layout", date: "2025-01-06", status: "todo", technician_id: "T005" },
  { vehicle_id: "EV009", hub: "HSR Layout", date: "2025-01-06", status: "done", technician_id: "T007" },
  { vehicle_id: "EV010", hub: "Kolkata", date: "2025-01-06", status: "in_progress", technician_id: "T008" }
];