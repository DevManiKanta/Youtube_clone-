import React,{useEffect,useState} from 'react';
import { Box,Typography} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Badge from '@mui/material/Badge';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MoreIcon from '@mui/icons-material/MoreVert';
import VideocamIcon from '@mui/icons-material/Videocam';
import ReactPlayer from 'react-player';
import { HomeStyling } from './Homestyles';
import MicOutlinedIcon from '@mui/icons-material/MicOutlined';
import VediosList from './myData';
import { Home } from '@mui/icons-material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import HomeIcon from '@mui/icons-material/Home';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import HistoryIcon from '@mui/icons-material/History';
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import MovieFilterIcon from '@mui/icons-material/MovieFilter';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import DiamondIcon from '@mui/icons-material/Diamond';
import { Newspaper, Podcasts } from "@mui/icons-material";
import SportsScoreIcon from '@mui/icons-material/SportsScore';
import YouTubeIcon from '@mui/icons-material/YouTube';
import PlayCircleFilledIcon from '@mui/icons-material/PlayCircleFilled';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import Divider from '@mui/material/Divider';
import HoverVideoPlayer from 'react-hover-video-player';
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";


interface MyYoutube{
    newVedio: {
        id: string;
        title: string;
        thumbnailUrl: string;
        duration: string;
        uploadTime: string;
        views: string;
        author: string;
        videoUrl: string;
        description: string;
        subscriber: string;
        isLive: boolean;
    }
}

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing(3),
      width: 'auto',
    },
  }));
  
  const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }));
  
  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      // vertical padding + font size from searchIcon
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      width: '100%',
      [theme.breakpoints.up('md')]: {
        width: '20ch',
      },
    },
  }));
const VedioplayingCom = () => {
    const [playVideo,setPlayVideo]=useState<MyYoutube["newVedio"]>({
        id: "",
        title: "",
        thumbnailUrl: "",
        duration: "",
        uploadTime: "",
        views: "",
        author: "",
        videoUrl: "",
        description: "",
        subscriber:"",
        isLive: false,
        
    })
    const[myId,setId]=useState<string | undefined>('')
    const [searchtext, setSearchText] = useState('');
  const [EanbleSearchText, setEanbleSearchText] = useState(false)
  const [filteredVedios, setFilteredVedios] = useState(VediosList)
  const [isOpen, setIsOpen] = React.useState(false);
    const {id} =useParams();
    const VedioId=id
    const navigate=useNavigate();
    const playMyVedio=()=>{
        setId(VedioId)
        VediosList.find((newVedio,i)=>{
            if(newVedio.id.toString()===VedioId){
                    setPlayVideo(newVedio)
            }

        }) 
    }
    useEffect(()=>{
        playMyVedio();

    },[])
    const ArraiveNewVedio=(item:MyYoutube["newVedio"])=>{
       setPlayVideo(item)
       
    }


    const SearchMyTest=()=>{
      const x =VediosList.filter((item)=>
        item.title.toLocaleLowerCase().includes(searchtext.toLocaleLowerCase())
        )
      setFilteredVedios(x);      
  }
  const MyYouTubeSearch=(e:React.ChangeEvent<HTMLInputElement>)=>{
    setSearchText(e.target.value)
    SearchMyTest()
   
  }
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };
  return (
    <Box>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar  position="fixed" sx={{ backgroundColor: "white",boxShadow:"none"}}>
          <Toolbar>
          <Box sx={HomeStyling.MenuBarParentBox}>
            <Box onClick={toggleDrawer}>
              <MenuIcon sx={{ color: "black" }} />
            </Box>
            <Drawer
              open={isOpen}
              onClose={toggleDrawer}
              direction="left"
              className="ReactDrawer"
            >
               <Box sx={{display:"flex",alignItems:"center",justifyContent:"center",marginLeft:'10%'}}>
               <Box onClick={toggleDrawer}>
              <MenuIcon sx={{ color: "black" }} />
            </Box>
            <Box>
              <Box
                component={"img"}
                src="/Youtube.png"
                sx={{ borderRadius: "15px"}}
              />
            </Box>
               </Box>
              <Box sx={HomeStyling.DrawerParentBox}>
                  <Box sx={HomeStyling.DrawerIconsBox}>
                    <HomeIcon sx={HomeStyling.Icon}/>
                    <FlashOnIcon sx={HomeStyling.Icon}/>
                    <SubscriptionsIcon sx={HomeStyling.Icon}/>
                  </Box>
                  <Box>
                      <Typography sx={HomeStyling.IconFont}>Home</Typography>
                      <Typography sx={HomeStyling.IconFont}>Shorts</Typography>
                      <Typography sx={HomeStyling.IconFont}>Subscription</Typography>
                  </Box>
              </Box>
               <Divider/>
                 <Box>
                    <Box sx={HomeStyling.DrawerParentBox}>
                  <Box sx={HomeStyling.DrawerIconsBox}>
                    <HistoryIcon sx={HomeStyling.Icon}/>
                    <WatchLaterIcon sx={HomeStyling.Icon}/>
                    <ThumbUpIcon sx={HomeStyling.Icon}/> 
                  </Box>
                  <Box>
                      <Typography sx={HomeStyling.IconFont}>History</Typography>
                      <Typography sx={HomeStyling.IconFont}>Watch Later</Typography>
                      <Typography sx={HomeStyling.IconFont}>Liked Vedios </Typography>
                  </Box>
              </Box>
              <Divider />

                  </Box>
                  <Box>
                    <Box sx={HomeStyling.DrawerParentBox}>
                  <Box sx={HomeStyling.DrawerIconsBox}>
                    <WhatshotIcon sx={HomeStyling.Icon}/>
                    <LocalMallIcon sx={HomeStyling.Icon}/>
                    <MusicNoteIcon sx={HomeStyling.Icon}/>
                    <MovieFilterIcon sx={HomeStyling.Icon}/>
                    <LiveTvIcon sx={HomeStyling.Icon}/>
                    <SportsEsportsIcon sx={HomeStyling.Icon}/>
                    <Newspaper sx={HomeStyling.Icon}/>
                    <SportsScoreIcon sx={HomeStyling.Icon}/>
                    <LocalLibraryIcon sx={HomeStyling.Icon}/>
                    <DiamondIcon sx={HomeStyling.Icon}/>
                    <Podcasts sx={HomeStyling.Icon}/>
                  </Box>
                  <Box>
                      <Typography sx={HomeStyling.IconFont}>Trending</Typography>
                      <Typography sx={HomeStyling.IconFont}>shopping</Typography>
                      <Typography sx={HomeStyling.IconFont}>Music </Typography>
                      <Typography sx={HomeStyling.IconFont}>Movies</Typography>
                      <Typography sx={HomeStyling.IconFont}>Live</Typography>
                      <Typography sx={HomeStyling.IconFont}>Gaming </Typography>
                      <Typography sx={HomeStyling.IconFont}>News</Typography>
                      <Typography sx={HomeStyling.IconFont}>sports</Typography>
                      <Typography sx={HomeStyling.IconFont}>Learning </Typography>
                      <Typography sx={HomeStyling.IconFont}>Fashin </Typography>
                      <Typography sx={HomeStyling.IconFont}>podcasts </Typography>
                  </Box>
              </Box>
              <Divider/>
              <Box>
                <Typography sx={{color:"black",padding:"10px"}} variant="h6">More From Youtube</Typography>
                <Box sx={HomeStyling.DrawerParentBox}>
                  <Box sx={{...HomeStyling.DrawerIconsBox,color:'red'}}>
                    <YouTubeIcon sx={HomeStyling.Icon}/>
                    <PlayCircleFilledIcon sx={HomeStyling.Icon}/>
                    <ChildCareIcon sx={HomeStyling.Icon}/> 
                  </Box>
                  <Box>
                      <Typography sx={HomeStyling.IconFont}>Premium</Typography>
                      <Typography sx={HomeStyling.IconFont}>Youtube Music</Typography>
                      <Typography sx={HomeStyling.IconFont}>Youtube Kids </Typography>
                  </Box>
              </Box>
              </Box>

                  </Box>
            </Drawer>
            <Box>
              <Box
                component={"img"}
                src="/Youtube.png"
                sx={{ borderRadius: "15px",width:{xs:'100px'}}}
              />
            </Box>
           </Box>
            <Typography
              variant="h6"
              noWrap
              component="div"
              sx={{ display: { xs: "none", sm: "block" } }}
            ></Typography>
            <SearchIconWrapper></SearchIconWrapper>
            <Box sx={HomeStyling.Searchbar}>
              <StyledInputBase
                placeholder="Search"
                inputProps={{ "aria-label": "search" }}
                sx={{ color: "black" }}
                value={searchtext}
                onChange={MyYouTubeSearch}
              />
               <Box sx={HomeStyling.SearchBox}>
              <SearchIcon/>
            </Box>
            </Box>
            <Box sx={HomeStyling.MicBox}>
              <MicOutlinedIcon />
            </Box>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ display: { xs: "none", md: "flex" } }}>
              <IconButton
                size="large"
                aria-label="show 4 new mails"
                color="inherit"
              >
                <VideocamIcon sx={{ color: "black" }} />
              </IconButton>
              <IconButton
                size="large"
                aria-label="show 17 new notifications"
                color="inherit"
              >
                <Badge badgeContent={17} color="error">
                  <NotificationsIcon sx={{ color: "black" }} />
                </Badge>
              </IconButton>
              <IconButton
                size="large"
                edge="end"
                aria-label="account of current user"
                aria-haspopup="true"
                sx={{ color: "black" }}
              >
                <AccountCircle />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
      </Box>
      <Box sx={HomeStyling.MainContainerBox}>
        <Box sx={HomeStyling.vedioDisplayBox}>
          <ReactPlayer
            url={playVideo.videoUrl}
            width="100%"
            height="600px"
            light={playVideo.thumbnailUrl}
            controls={true}
            playing={false}
            playIcon={<PlayCircleIcon sx={HomeStyling.playIcon}/>}
            className="VedioDisplaying"

          />
          <Box sx={{ fontSize: "20px", marginTop: "10px", padding: "15px",display:{lg:'flex',sm:"flex",xs:'none'},fontFamily:"Roboto" }}>
            {playVideo.title}||{playVideo.description}
          </Box>
          <Box sx={HomeStyling.AccordianFont}>
          <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>{playVideo.title}...</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          {playVideo.title}||{playVideo.description}
          </Typography>
          <Typography>{playVideo.views}|| 10 Hours Ago</Typography>
        </AccordionDetails>
      </Accordion>
      </Box>
          <Box>
            <Typography
              sx={HomeStyling.ViewsFont}
            >
              {playVideo.views}|| 10 Hours Ago
            </Typography>
          </Box>
        </Box>
        <Box
          sx={HomeStyling.LinemodelCards}
          
        >
          {VediosList.map((item, i) => {
            return (
              <Box key={item.id} sx={HomeStyling.EachCard2}>
                <Box
                  component={"img"}
                  src={item.thumbnailUrl}
                  alt={item.title}
                  sx={HomeStyling.videocomp}
                  onClick={()=>ArraiveNewVedio(item)}
                />
                <Box>
                  <Typography variant="h6" sx={HomeStyling.itemtitle}>{item.title}</Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}

export default VedioplayingCom