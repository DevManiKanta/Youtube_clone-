import React,{useState} from 'react';
import { Box } from '@mui/material';
import { YoutubeStyling } from './MyYoutubeStyle';
import {Typography} from '@mui/material';
import YouTube from "react-youtube";
import { HomeStyling } from "./Homestyles";
import VediosList from "./myData";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import VideocamIcon from "@mui/icons-material/Videocam";
import ReactPlayer from "react-player";
import MicOutlinedIcon from "@mui/icons-material/MicOutlined";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import HomeIcon from "@mui/icons-material/Home";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import HistoryIcon from "@mui/icons-material/History";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import MovieFilterIcon from "@mui/icons-material/MovieFilter";
import LiveTvIcon from "@mui/icons-material/LiveTv";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";
import DiamondIcon from "@mui/icons-material/Diamond";
import { Newspaper, Podcasts } from "@mui/icons-material";
import SportsScoreIcon from "@mui/icons-material/SportsScore";
import YouTubeIcon from "@mui/icons-material/YouTube";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import Divider from "@mui/material/Divider";
import Home from './Home';

interface Istate {
    MyVedios:{
    id: string;
    snippet: {
      channelId: string;
      description: string;
      publishTime: string;
      publishedAt: string;
      thumbnails: {
        high: {
          url: string;
        };
      };
      title: string;
      channelTitle: string;
    }}[],
    searchtext: string;
  EanbleSearchText: boolean;
  onHoverVedio: string;
  isOpen: boolean;
  Videos: {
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
    isLive: Boolean;
  }[];
  }
  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: "inherit",
    "& .MuiInputBase-input": {
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create("width"),
      width: "100%",
      [theme.breakpoints.up("md")]: {
        width: "20ch",
      },
    },
  }));
const LatestYoutube = () => {
  const [myvediodata, setMyVediodata] = useState();
  const [searchtext, setSearchText] = useState<Istate["searchtext"]>("");
  const [EanbleSearchText, setEanbleSearchText] =
    useState<Istate["EanbleSearchText"]>(false);
  const [filteredVedios, setFilteredVedios] =
    useState<Istate["Videos"]>(VediosList);
  const [onHoverVedio, setOnHoverVedio] = useState<Istate["onHoverVedio"]>("");
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState<Istate["isOpen"]>(false);
  
    const [vedios, setVedios] = React.useState<Istate["MyVedios"]>([]);
    const myFetchedData = () => {
      fetch(Url,{
        method: "GET",
        headers:{
          Authorization:
        }
      })
        .then((response) => response.json())
        .then((responseJson) => {
          setVedios(responseJson.items);
          console.log(responseJson.items);
        })
        .catch((error) => {
          console.error(error);
        });
    };
    React.useEffect(() => {
      myFetchedData();
    }, []);
    const opts = {
        height: "300",
        width: "400",
        playerVars: {},
      };
      const YoutubeStyle = {
        height: "300",
        width: "400",
        borderRadius: "15px",
      };
  return (
    <Box>
        <Box sx={YoutubeStyling.MappedMainBox}>
        {vedios ? (
          vedios.map((item: any) => {
            return (
              <Box key={item.id} sx={YoutubeStyling.VedioPlayingBox}>
                <YouTube
                  videoId={item.id.videoId}
                  opts={opts}
                  style={YoutubeStyle}
                />
                <Typography sx={YoutubeStyling.Title}>
                  {item.snippet.title.slice(0, 20)}
                </Typography>
                <Typography sx={YoutubeStyling.Title}>
                  {item.snippet.channelTitle}
                </Typography>
              </Box>
            );
          })
        ) : (
           <Home/>
        )}
      </Box>
    </Box>
  )
}

export default LatestYoutube