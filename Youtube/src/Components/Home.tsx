import React, { useState, useEffect } from "react";
import { Box, TextField } from "@mui/material";
import { HomeStyling } from "./Homestyles";
import VediosList from "./myData";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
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
const Home = () => {
  const [myvediodata, setMyVediodata] = useState();
  const [searchtext, setSearchText] = useState<Istate["searchtext"]>("");
  const [EanbleSearchText, setEanbleSearchText] =
    useState<Istate["EanbleSearchText"]>(false);
  const [filteredVedios, setFilteredVedios] =
    useState<Istate["Videos"]>(VediosList);
  const [onHoverVedio, setOnHoverVedio] = useState<Istate["onHoverVedio"]>("");
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState<Istate["isOpen"]>(false);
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
  return (
    <Box sx={HomeStyling.parent}>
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
      <Box sx={HomeStyling.Box1}>
        {LatestData.map((item, i) => {
          return (
            <Box key={item.id} sx={HomeStyling.EachCard}>
              <Link to={`/Vedios/${item.id}`}>
                {item.id !== onHoverVedio ? (
                  <Box
                    component={"img"}
                    src={item.thumbnailUrl}
                    sx={HomeStyling.videocomp}
                    alt=""
                    onMouseEnter={() => onPlayVedio(item.id)}
                  />
                ) : (
                  <Box>
                    <ReactPlayer
                      url={item.videoUrl}
                      width="400px"
                      height="200px"
                      controls={true}
                      playing={true}
                    />
                  </Box>
                )}
              </Link>
              <Box sx={{display:"flex",justifyContent:'flex-start',flexDirection:"column",textAlign:"left",}}>
              <Typography variant="h6" sx={HomeStyling.itemtitle}>
                {item.title}
              </Typography>
              <Typography sx={{color:'grey'}}>{item.author}</Typography>
              <Typography sx={{color:'grey'}}>{item.views} Views  . 1hour ago</Typography>
              </Box>
            </Box>
          );
        })}
        {LatestData.length > 0 ? (
          ""
        ) : (
          <Box sx={HomeStyling.NoMatchesAvailableBox}>
            <Typography sx={HomeStyling.NoMatchesAvailable}>
              No-Matches-Available
            </Typography>
            <Box
              component={"img"}
              src={
                "https://img.freepik.com/free-photo/pause-icon-multimedia-entertainment-perforated-paper_53876-47096.jpg?size=626&ext=jpg&ga=GA1.1.806405446.1701862305&semt=ais"
              }
              sx={{ borderRadius: "15px" }}
            />
          </Box>
        )}
      </Box>
      <Box sx={HomeStyling.sideBar}>
        <Box sx={HomeStyling.DrawerIconsBox}>
          <HomeIcon sx={HomeStyling.Icon} />
          <FlashOnIcon sx={HomeStyling.Icon} />
          <SubscriptionsIcon sx={HomeStyling.Icon} />
          <MovieFilterIcon sx={HomeStyling.Icon}/>
        </Box>
      </Box>
    </Box>
  );
};

export default Home;
