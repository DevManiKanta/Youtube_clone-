 export const HomeStyling = {
   parent: {
     height: "100vh",
   },
   Appbar:{
    backgroundColor: "white",
    boxShadow:"none",
   },
   Navbar: {
     display: "flex",
     alignItems: "center",
     justifyContent: "space-evenly",
     border: "1px solid",
   },
   Box1: {
     display: "flex",
     alignItems: "center",
     justifyContent: "space-evenly",
     flexDirection: { lg: "row", sm: "row", xs: "column" },
     flexWrap: { lg: "Wrap", sm: "Wrap", xs: "Wrap" },
     marginTop: "2%",
      mt:"5%"
   },
   EachCard: {
     display: "flex",
     alignItems: "center",
     justifyContent: "space-evenly",
     //  boxShadow: "rgba(14, 30, 37, 0.12) 0px 2px 4px 0px, rgba(14, 30, 37, 0.32) 0px 2px 16px 0px",
     flexDirection: "column",
     borderRadius: "15px",
     margin: { lg: "35px", sm: "20px", xs: "30px" },
     width: { lg: "20%", md: "100%", sm: "100%" },
     height: "25vh",
     textAlign: { sm: "center", xs: "center" },
   },
   videocomp: {
     width: { lg: "100%", sm: "100%", xs: "100%" },
     height: "23vh",
     borderRadius: "15px",
   },

   MicBox: {
     width: "40px",
     height: "40px",
     borderRadius: "20px",
     color: "black",
     display: { lg: "flex", md:"none", sm: "flex", xs: "none" },
     alignItems: "center",
     justifyContent: "center",
     marginLeft: "15px",
     position: "absolute",
     left: { lg: "60%", sm: "80%", xs: "70%" },
     boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
   },
   SearchBox: {
     width: "35px",
     height: "35px",
     borderRadius: "20px",
     color: "black",
     display: { lg: "flex", sm: "flex", xs: "flex" },
     alignItems: "center",
     justifyContent: "center",
     marginLeft: "15px",
     position: "absolute",
     left: { lg: "80%", sm: "80%", xs: "70%" },
   },
   Searchbar: {
     display: { lg: "flex", sm: "flex", xs: "flex" },
     width: { lg: "30%", sm: "40%", xs: "70%" },
     height: "40px",
     boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
     position: "absolute",
     borderRadius: "20px",
     left: { lg: "30%", sm: "30%", xs: "25%" },
     zIndex: { lg: "0", sm: "0", xs: "2" },
     paddig: { lg: "0", sm: "0", xs: "10px" },
   },
   SearchbaronMobile: {
     // display:{lg:"none",sm:"none",xs:"Block"},
     width: { lg: "30%", sm: "40%", xs: "80%" },
     height: "40px",
     boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
     position: "absolute",
     borderRadius: "20px",
     left: "30%",
     zIndex: { lg: "0", sm: "0", xs: "2" },
   },
   EachCard2: {
     display: "flex",
     alignItems: { lg: "center", sm: "center", xs: "center" },
     justifyContent: { lg: "space-evenly", sm: "center", xs: "center" },
     borderRadius: "15px",
     flexDirection: "column",
     margin: { lg: "15px", xs: "10px" },
     width: { lg: "80%", sm: "50%", xs: "90%" },
     height: "25vh",
     textAlign: { sm: "center", xs: "center" },
     //    marginRight:{lg:"0%",sm:"0%",xs:"12%"},
   },
   vedioDisplayBox: {
     width: { lg: "61%", sm: "100%", xs: "100%" },
     height: { lg: "605px", sm: "100%", xs: "100%" },
     borderRadius: "15px",
   },
   MainContainerBox: {
     display: "flex",
     height: "160vh",
     flexDirection: { lg: "row", sm: "column", xs: "column" },
     justifyContent: {
       lg: "space-evenly",
       sm: "space-between",
       xs: "space-between",
     },
     marginTop: { lg: "4%", sm: "1%", xs: "1%" },
   },
   Icons: {
     color: "black",
   },
   DrawerIconsBox: {
     width: "40%",
     display: "flex",
     alignItems: "center",
     justifyContent: "space-evenly",
     color: "black",
     flexDirection: "column",
   },
   DrawerParentBox: {
     width: "100%",
     display: "flex",
     alignItems: "center",
     justifyContent: "flex-evenly",
     color: "black",
     flexDirection: "row",
     margin: "10px",
   },
   Icon: {
     padding: "12px",
   },
   IconFont: {
     padding: "12px",
   },
   MenuBarParentBox: {
     display: "flex",
     alignItems: { lg: "center", sm: "center", xs: "center" },
     justifyContent: { lg: "space-evenly", sm: "center", xs: "flex-start" },
     flexDirection: { lg: "row", sm: "row", xs: "column" },
     marginLeft: { lg: "px", sm: "0px", xs: "-20px" },

   },
   MoreFromYoutube: {
     color: "black",
     padding: "10px",
   },
   YoutubeImg: {
     borderRadius: "15px",
     width:{lg:"140px",xs:"100px"}
   },
   itemtitle: {
     fontSize: "1.2rem",
     fontWeight:"700",
     fontFamily:  "Roboto,Arial sans-serif"
   },
   NoMatchesAvailable:{
    color:"red",
    fontSize:"25px",
    fontFamily:"Roboto"

   },
   NoMatchesAvailableBox:{
    display:"flex",
    alignItems:'center',
    flexDirection:"column"
   },
   toggleButtonDrawer:{
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    marginLeft:'10%'

   },
   vedioNotifIcon:{
    color: "black" ,
   },
   MainMenuIcon:{
    color: "black",
    display:{lg:"block",sm:"block",xs:"none"}

   },
   VideoIconBox:
   { display: { xs: "none", md: "flex" }
   ,marginRight:"40px",
},
LinemodelCards:{
    display: "flex",
    alignItems: { lg: "center", sm: "center", xs: "center" },
    justifyContent: "space-evenly",
    flexDirection: { lg: "column", sm: "column", xs: "column" },
    marginTop: { lg: "117.5%" },
    flexWrap: { lg: "no-wrap" },

  },
  ViewsFont:{
 fontSize: "20px", 
 marginTop: "10px", 
 padding: "15px", 
 display:{lg:'flex',sm:"flex",xs:'none'},
 fontFamily:"Roboto" 
},
AccordianFont:
{ fontSize: "20px",
 marginTop: "10px", 
 padding: "15px",
 display:{lg:'none',sm:"none",xs:'block'},
 fontFamily:"Roboto" },
 playIcon:{color:"red",
 fontSize:"100px"},
 sideBar:{
  width:"9%",
  heightL:"12vh",
  top:'100px',
  position:'absolute',
 }
  
 };