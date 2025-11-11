export const runtime = "nodejs"

// Mock data for demonstration - in production, this would connect to your FastAPI backend
export async function GET() {
  const institutions = [
    { id: 1, name: "Vignan University", location: "Guntur, Andhra Pradesh", type: "Private", ranking: 15 },
    { id: 2, name: "KL University", location: "Vijayawada, Andhra Pradesh", type: "Private", ranking: 22 },
    { id: 3, name: "SRM University", location: "Chennai, Tamil Nadu", type: "Private", ranking: 8 },
    { id: 4, name: "VIT University", location: "Vellore, Tamil Nadu", type: "Private", ranking: 12 },
    { id: 5, name: "RVR JC College", location: "Guntur, Andhra Pradesh", type: "Public", ranking: 35 },
    { id: 6, name: "VFSTR (Vignan's Foundation)", location: "Guntur, Andhra Pradesh", type: "Private", ranking: 12 },
    { id: 7, name: "Nirula Institute of Technology", location: "Guntur, Andhra Pradesh", type: "Private", ranking: 45 },
    {
      id: 8,
      name: "LARA Institute of Science and Technology",
      location: "Vijayawada, Andhra Pradesh",
      type: "Private",
      ranking: 52,
    },
    { id: 9, name: "Vignan University Vizag", location: "Visakhapatnam, Andhra Pradesh", type: "Private", ranking: 28 },
    {
      id: 10,
      name: "VVIT (Vignan Vardhaman)",
      location: "Visakhapatnam, Andhra Pradesh",
      type: "Private",
      ranking: 38,
    },
    { id: 11, name: "Andhra University", location: "Visakhapatnam, Andhra Pradesh", type: "Government", ranking: 18 },
    {
      id: 12,
      name: "Sri Vasavi Engineering College",
      location: "Tadepalligudem, Andhra Pradesh",
      type: "Private",
      ranking: 62,
    },
    {
      id: 13,
      name: "JNTU Hyderabad Regional Centre",
      location: "Hyderabad, Telangana",
      type: "Government",
      ranking: 25,
    },
    { id: 14, name: "CMR Institute of Technology", location: "Hyderabad, Telangana", type: "Private", ranking: 48 },
    { id: 15, name: "Malla Reddy Engineering College", location: "Hyderabad, Telangana", type: "Private", ranking: 55 },
    {
      id: 16,
      name: "Gokaraju Rangaraju Institute of Engineering and Technology",
      location: "Hyderabad, Telangana",
      type: "Private",
      ranking: 52,
    },
    {
      id: 17,
      name: "Chaitanya Bharathi Institute of Technology",
      location: "Hyderabad, Telangana",
      type: "Private",
      ranking: 45,
    },
    {
      id: 18,
      name: "Lovely Professional University - Andhra Pradesh",
      location: "Visakhapatnam, Andhra Pradesh",
      type: "Private",
      ranking: 32,
    },
    {
      id: 19,
      name: "Anil Neerukonda Institute of Technology",
      location: "Visakhapatnam, Andhra Pradesh",
      type: "Private",
      ranking: 58,
    },
    { id: 20, name: "GITAM University", location: "Visakhapatnam, Andhra Pradesh", type: "Private", ranking: 20 },
    {
      id: 21,
      name: "Raghu Institute of Technology",
      location: "Visakhapatnam, Andhra Pradesh",
      type: "Private",
      ranking: 68,
    },
    {
      id: 22,
      name: "Sreenidhi Institute of Science and Technology",
      location: "Hyderabad, Telangana",
      type: "Private",
      ranking: 70,
    },
    {
      id: 23,
      name: "Institute of Aeronautical Engineering",
      location: "Hyderabad, Telangana",
      type: "Private",
      ranking: 72,
    },
    {
      id: 24,
      name: "Saveetha Institute of Medical and Technical Sciences",
      location: "Chennai, Tamil Nadu",
      type: "Private",
      ranking: 35,
    },
    {
      id: 25,
      name: "Kalasalingam Academy of Research and Education",
      location: "Virudunagar, Tamil Nadu",
      type: "Private",
      ranking: 42,
    },
  ]

  return Response.json({ institutions })
}
