import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import YouTube from "react-youtube";
import Home from "./Home";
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
import { YoutubeStyling } from "./MyYoutubeStyle";
import { TimeToLeaveSharp } from "@mui/icons-material";
interface Istate {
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
  searchtext: string;
  EanbleSearchText: boolean;
  onHoverVedio: string;
  isOpen: boolean;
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
const MyYoutube = () => {
  const [myvediodata, setMyVediodata] = useState();
  const [searchtext, setSearchText] = useState<Istate["searchtext"]>("");
  const [EanbleSearchText, setEanbleSearchText] =
    useState<Istate["EanbleSearchText"]>(false);
  const [filteredVedios, setFilteredVedios] =
    useState<Istate["Videos"]>(VediosList);
  const [onHoverVedio, setOnHoverVedio] = useState<Istate["onHoverVedio"]>("");
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState<Istate["isOpen"]>(false);
  const API = "AIzaSyDZrI4QFiO23D7EKrkRzJE57XlnHLsYZmM";
  const AccessToken =
    "ya29.a0AfB_byAV9k3GhQTr02mSNLKlGZpdb9L-ZF3VW3DYy2cwzX5iiXolciJ74nLhb5FpYRMcyoSGXOLHMk_Mtyl3AUKkOWRSJUvfXHC28LGSOkyoNXg0Uuc_HJGQRYwhUtnIeTVys7l0iwA5b8huO22ACvLOi5J926YWn7-2aCgYKAaUSARISFQHGX2Mifed-ZSFoJ1U2-MF0e7Op1A0171";
  const result = 24;
  const url = `https://www.googleapis.com/youtube/v3/search?key=${API}&channelId=&part=snippet,id&order=date&maxResults=${result}`;
  const [vedios, setVedios] = useState([]);
  const myFetchedData = () => {
    fetch(url, {
      method: "GET",
      headers: {
        Authorization:
          "150188307892-p5v0c659a826mh8ivkte1qs8fckctt8p.apps.googleusercontent.com",
      },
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
  useEffect(() => {
    myFetchedData();
  }, []);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };
  const SearchMyTest = () => {
    const value = VediosList.filter((item) =>
      item.title.toLocaleLowerCase().includes(searchtext.toLocaleLowerCase())
    );
    setFilteredVedios(value);
  };
  const MyYouTubeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
    SearchMyTest();
  };
  const LatestData = searchtext == "" ? VediosList : filteredVedios;
  const onPlayVedio = (Id: string) => {
    VediosList.find((item) => {
      if (item.id === Id) return setOnHoverVedio(Id);
    });
  };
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
      <Box>
        <AppBar position="fixed" sx={HomeStyling.Appbar}>
          <Toolbar>
            <Box sx={HomeStyling.MenuBarParentBox}>
              <Box onClick={toggleDrawer}>
                <MenuIcon sx={HomeStyling.MainMenuIcon} />
              </Box>
              <Drawer
                open={isOpen}
                onClose={toggleDrawer}
                direction="left"
                className="ReactDrawer"
              >
                <Box sx={HomeStyling.toggleButtonDrawer}>
                  <Box onClick={toggleDrawer}>
                    <MenuIcon sx={{ color: "black" }} />
                  </Box>
                  <Box>
                    <Box
                      component={"img"}
                      src="/Youtube.png"
                      sx={{ borderRadius: "15px" }}
                    />
                  </Box>
                </Box>
                <Box sx={HomeStyling.DrawerParentBox}>
                  <Box sx={HomeStyling.DrawerIconsBox}>
                    <HomeIcon sx={HomeStyling.Icon} />
                    <FlashOnIcon sx={HomeStyling.Icon} />
                    <SubscriptionsIcon sx={HomeStyling.Icon} />
                  </Box>
                  <Box>
                    <Typography sx={HomeStyling.IconFont}>Home</Typography>
                    <Typography sx={HomeStyling.IconFont}>Shorts</Typography>
                    <Typography sx={HomeStyling.IconFont}>
                      Subscription
                    </Typography>
                  </Box>
                </Box>
                <Divider />
                <Box>
                  <Box sx={HomeStyling.DrawerParentBox}>
                    <Box sx={HomeStyling.DrawerIconsBox}>
                      <HistoryIcon sx={HomeStyling.Icon} />
                      <WatchLaterIcon sx={HomeStyling.Icon} />
                      <ThumbUpIcon sx={HomeStyling.Icon} />
                    </Box>
                    <Box>
                      <Typography sx={HomeStyling.IconFont}>History</Typography>
                      <Typography sx={HomeStyling.IconFont}>
                        Watch Later
                      </Typography>
                      <Typography sx={HomeStyling.IconFont}>
                        Liked Vedios{" "}
                      </Typography>
                    </Box>
                  </Box>
                  <Divider />
                </Box>
                <Box>
                  <Box sx={HomeStyling.DrawerParentBox}>
                    <Box sx={HomeStyling.DrawerIconsBox}>
                      <WhatshotIcon sx={HomeStyling.Icon} />
                      <LocalMallIcon sx={HomeStyling.Icon} />
                      <MusicNoteIcon sx={HomeStyling.Icon} />
                      <MovieFilterIcon sx={HomeStyling.Icon} />
                      <LiveTvIcon sx={HomeStyling.Icon} />
                      <SportsEsportsIcon sx={HomeStyling.Icon} />
                      <Newspaper sx={HomeStyling.Icon} />
                      <SportsScoreIcon sx={HomeStyling.Icon} />
                      <LocalLibraryIcon sx={HomeStyling.Icon} />
                      <DiamondIcon sx={HomeStyling.Icon} />
                      <Podcasts sx={HomeStyling.Icon} />
                    </Box>
                    <Box>
                      <Typography sx={HomeStyling.IconFont}>
                        Trending
                      </Typography>
                      <Typography sx={HomeStyling.IconFont}>
                        shopping
                      </Typography>
                      <Typography sx={HomeStyling.IconFont}>Music </Typography>
                      <Typography sx={HomeStyling.IconFont}>Movies</Typography>
                      <Typography sx={HomeStyling.IconFont}>Live</Typography>
                      <Typography sx={HomeStyling.IconFont}>Gaming </Typography>
                      <Typography sx={HomeStyling.IconFont}>News</Typography>
                      <Typography sx={HomeStyling.IconFont}>sports</Typography>
                      <Typography sx={HomeStyling.IconFont}>
                        Learning{" "}
                      </Typography>
                      <Typography sx={HomeStyling.IconFont}>Fashin </Typography>
                      <Typography sx={HomeStyling.IconFont}>
                        podcasts{" "}
                      </Typography>
                    </Box>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography sx={HomeStyling.MoreFromYoutube} variant="h6">
                      More From Youtube
                    </Typography>
                    <Box sx={HomeStyling.DrawerParentBox}>
                      <Box sx={{ ...HomeStyling.DrawerIconsBox, color: "red" }}>
                        <YouTubeIcon sx={HomeStyling.Icon} />
                        <PlayCircleFilledIcon sx={HomeStyling.Icon} />
                        <ChildCareIcon sx={HomeStyling.Icon} />
                      </Box>
                      <Box>
                        <Typography sx={HomeStyling.IconFont}>
                          Premium
                        </Typography>
                        <Typography sx={HomeStyling.IconFont}>
                          Youtube Music
                        </Typography>
                        <Typography sx={HomeStyling.IconFont}>
                          Youtube Kids{" "}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Drawer>
              <Box>
                <Box
                  onClick={toggleDrawer}
                  component={"img"}
                  src="/Youtube.png"
                  sx={HomeStyling.YoutubeImg}
                />
              </Box>
            </Box>
            <Box sx={HomeStyling.Searchbar}>
              <StyledInputBase
                placeholder="Search"
                inputProps={{ "aria-label": "search" }}
                sx={HomeStyling.vedioNotifIcon}
                value={searchtext}
                onChange={MyYouTubeSearch}
              />
              <Box sx={HomeStyling.SearchBox}>
                <SearchIcon />
              </Box>
            </Box>
            <Box sx={HomeStyling.MicBox}>
              <MicOutlinedIcon />
            </Box>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={HomeStyling.VideoIconBox}>
              <IconButton
                size="large"
                aria-label="show 4 new mails"
                color="inherit"
              >
                <VideocamIcon sx={HomeStyling.vedioNotifIcon} />
              </IconButton>
              <IconButton
                size="large"
                aria-label="show 17 new notifications"
                color="inherit"
              >
                <Badge badgeContent={5} color="error">
                  <NotificationsIcon sx={HomeStyling.vedioNotifIcon} />
                </Badge>
              </IconButton>
              <IconButton
                size="large"
                edge="end"
                aria-label="account of current user"
                aria-haspopup="true"
                sx={HomeStyling.vedioNotifIcon}
              >
                <AccountCircle />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
      </Box>
      <Box sx={YoutubeStyling.MappedMainBox}>
        {vedios ? (
          vedios.map((item: any) => {
            return (
              <Link to= {`/Vedios/${item.id.videoId}`}>
              <Box key={item.id} sx={YoutubeStyling.VedioPlayingBox}>
                <YouTube
                  videoId={item.id.videoId}
                  opts={opts}
                  style={YoutubeStyle}
                />
                <Typography sx={YoutubeStyling.Title}>
                  {item.snippet.title.slice(0, 20)}
                </Typography>
              </Box>
              </Link>
            );
          })
        ) : (
           <Home/>
        )}
      </Box>
    </Box>
  );
};

export default MyYoutube;
